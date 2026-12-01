import java.awt.*;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.awt.geom.*;
import java.util.Timer;
import java.util.TimerTask;
import scenegraphlib.SGRenderer;
import scenegraphlib.nodes.SGNode;
import scenegraphlib.nodes.SGShape;
import scenegraphlib.nodes.SGTransform;

public class Airplane extends Frame {
    //Period between two frames
    private long period = 30;
    //The next frame is first rendered to a hidden back buffer and then copied to the screen
    Image backBuffer;

    //This panel is used for drawing on-screen
    Panel myPanel;
    int panelWidth = 640;
    int panelHeight = 480;
    //the scene graph represented by its root node
    SGNode sceneGraph = null;

    //This is the renderer which traverses the scene graph data structure to generate the image
    SGRenderer renderer = null;

    public Airplane() {
        setTitle("SG Example");

        myPanel = new MyPanel();
        myPanel.setPreferredSize(new Dimension(panelWidth, panelHeight));

        add(myPanel);
        setResizable(false);

        //the app will be terminated if window is closed
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) {
                System.exit(0);
            }
        });

        //compress the window size so that it fits the contained 2D components
        pack();

        //prepare the back buffer for rendering
        backBuffer = myPanel.createImage(panelWidth, panelHeight);

        //get the scene graph (root node)
        sceneGraph = (SGNode) createSG();

        //the renderer requires the scene graph data structure for traversal and the back buffer image used for rendering
        renderer = new SGRenderer(sceneGraph, backBuffer);

        //the rendering process is executed frequently in order to render the next frame
        initRenderThread();

        //make this window visible
        setVisible(true);
    }

    //transform nodes which are changed by the animation
    SGTransform planeTransform = null;
    SGTransform leftPropRotation = null;
    SGTransform rightPropRotation = null;

    //Creates the scene graph data structure
    private SGNode createSG() {
        //Scene graph:
        //planeTransform (animated translation)
        // |- SGShape airplane
        // |- SGTransform leftPropPosition (fixed translation)
        // |    `- SGTransform leftPropRotation (animated rotation)
        // |         `- SGShape propellor
        // `- SGTransform rightPropPosition (fixed translation)
        //      `- SGTransform rightPropRotation (animated rotation)
        //           `- SGShape propellor
        //
        //Matrix of a propellor: M = T_plane * T_position * R_rotation
        //-> rotation is applied first (around (0,0)), then the translations

        planeTransform = new SGTransform();

        SGShape airplaneShape = new SGShape(createAirplaneGeom());
        airplaneShape.setColor(Color.LIGHT_GRAY);
        planeTransform.addChild(airplaneShape);

        //left propellor
        SGTransform leftPropPosition = new SGTransform();
        leftPropPosition.getTransform().setToTranslation(-80, 0);
        leftPropRotation = new SGTransform();
        SGShape leftPropShape = new SGShape(createPropellorGeom());
        leftPropShape.setColor(Color.ORANGE);
        leftPropRotation.addChild(leftPropShape);
        leftPropPosition.addChild(leftPropRotation);
        planeTransform.addChild(leftPropPosition);

        //right propellor
        SGTransform rightPropPosition = new SGTransform();
        rightPropPosition.getTransform().setToTranslation(80, 0);
        rightPropRotation = new SGTransform();
        SGShape rightPropShape = new SGShape(createPropellorGeom());
        rightPropShape.setColor(Color.ORANGE);
        rightPropRotation.addChild(rightPropShape);
        rightPropPosition.addChild(rightPropRotation);
        planeTransform.addChild(rightPropPosition);

        return planeTransform;
    }

    //Propellor: thin vertical bar, pivot point is (0,0)
    private Shape createPropellorGeom() {
        return new Rectangle2D.Double(-4, -35, 8, 70);
    }

    //Airplane in local coordinates, origin (0,0) = center of the fuselage
    private Shape createAirplaneGeom() {
        Path2D.Double plane = new Path2D.Double();

        //wing
        plane.append(new Rectangle2D.Double(-120, -6, 240, 12), false);

        //fuselage
        plane.append(new Ellipse2D.Double(-18, -18, 36, 36), false);

        return plane;
    }

    private void initRenderThread() {
        //rendering and animation loop
        Timer t = new Timer();
        t.schedule(
                new TimerTask() {
                    //airplane position, starts left of the window
                    private int x = -120;
                    private final int y = panelHeight / 2;
                    //propellor rotation angle in radians
                    private double angle = 0;

                    //this timer's run method is executed every "period" milliseconds
                    @Override
                    public void run() {
                        //move airplane, start again on the left when it left the window on the right
                        planeTransform.getTransform().setToTranslation(x, y);
                        x += 2;
                        if (x > panelWidth + 120) x = -120;

                        //rotate propellors (translation is done by the parent nodes)
                        leftPropRotation.getTransform().setToRotation(angle);
                        rightPropRotation.getTransform().setToRotation(-angle);
                        angle += Math.toRadians(20);

                        //render scene to back buffer
                        renderer.renderScene();
                        //copy back buffer to front buffer
                        myPanel.repaint();
                    }
                }, 0, period);
    }

    public static void main(String[] args) {
        new Airplane();
    }

    //the panel for drawing
    private class MyPanel extends Panel {

        public void paint(Graphics g) {
            //copies back buffer to screen
            g.drawImage(backBuffer, 0, 0, null);
        }

        //update will be called by repaint()
        //make sure that the contents of the back buffer will copied to
        //the front buffer by calling paint again
        public void update(Graphics g) {
            paint(g);
        }
    }
}
