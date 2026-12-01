#!/usr/bin/env python3
"""PTY bridge for the Claude Terminal Obsidian plugin.

Usage: pty_helper.py COLS ROWS CMD [ARGS...]

stdin  -> written to the PTY (keyboard input from xterm.js)
stdout <- everything the PTY outputs
fd 3   -> control channel, one line per message: "COLS ROWS\n" resizes the PTY
Exit code mirrors the child's exit code.
"""
import errno
import fcntl
import os
import pty
import select
import signal
import struct
import sys
import termios

CTRL_FD = 3


def set_size(fd, cols, rows):
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", rows, cols, 0, 0))


def write_all(fd, data):
    while data:
        try:
            n = os.write(fd, data)
            data = data[n:]
        except OSError as e:
            if e.errno in (errno.EAGAIN, errno.EINTR):
                select.select([], [fd], [], 0.05)
                continue
            raise


def main():
    if len(sys.argv) < 4:
        sys.stderr.write("usage: pty_helper.py COLS ROWS CMD [ARGS...]\n")
        sys.exit(2)
    cols, rows, argv = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3:]

    pid, master = pty.fork()
    if pid == 0:
        try:
            os.execvp(argv[0], argv)
        except Exception as e:  # noqa: BLE001
            sys.stderr.write("exec failed: %s\n" % e)
        os._exit(127)

    set_size(master, cols, rows)

    def hangup(*_):
        # The child is a session leader (pty.fork -> setsid); SIGHUP its group.
        try:
            os.killpg(pid, signal.SIGHUP)
        except OSError:
            pass
        os._exit(0)

    signal.signal(signal.SIGTERM, hangup)
    signal.signal(signal.SIGINT, hangup)
    signal.signal(signal.SIGHUP, hangup)

    try:
        os.fstat(CTRL_FD)
        ctrl = CTRL_FD
    except OSError:
        ctrl = None

    inputs = [master, 0] + ([ctrl] if ctrl is not None else [])
    ctrl_buf = b""
    while True:
        try:
            ready, _, _ = select.select(inputs, [], [])
        except InterruptedError:
            continue

        if master in ready:
            try:
                data = os.read(master, 65536)
            except OSError:
                data = b""  # EIO: child side closed
            if not data:
                break
            write_all(1, data)

        if 0 in ready:
            data = os.read(0, 65536)
            if not data:  # plugin went away
                hangup()
            write_all(master, data)

        if ctrl is not None and ctrl in ready:
            data = os.read(ctrl, 4096)
            if not data:
                inputs.remove(ctrl)
                ctrl = None
                continue
            ctrl_buf += data
            while b"\n" in ctrl_buf:
                line, ctrl_buf = ctrl_buf.split(b"\n", 1)
                try:
                    c, r = (int(x) for x in line.split())
                    if c > 0 and r > 0:
                        set_size(master, c, r)
                except ValueError:
                    pass

    _, status = os.waitpid(pid, 0)
    sys.exit(os.waitstatus_to_exitcode(status) if hasattr(os, "waitstatus_to_exitcode") else 0)


if __name__ == "__main__":
    main()
