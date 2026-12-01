import java.awt.BasicStroke;
import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.Frame;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.Panel;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.awt.geom.Ellipse2D;
import java.awt.geom.Path2D;

public class Heart extends Frame {
	public Heart() {
		this.setSize(640, 480);
		this.setLocation(0,0);
		this.setTitle("Poly Fill");
		this.setLayout(new BorderLayout());
		this.add(new VectorPanel(),BorderLayout.CENTER);
	    this.addWindowListener
	    (
	    	new WindowAdapter() 
	    	{
	    		public void windowClosing(WindowEvent e) 
	    		{
	    			System.exit(0);
	    		}
	    	}
	    );	
	    
		this.setVisible(true);
	}
	
	public void draw(Graphics2D g2) {
		Path2D p = new Path2D.Float();
		p.moveTo(100, 50);
		p.curveTo(100, 10, 160, 10, 160, 50);
		p.curveTo(160, 90, 120, 115, 100, 130);
		p.curveTo(80, 115, 40, 90, 40, 50);
		p.curveTo(40, 10, 100, 10, 100, 50);
		p.closePath();
		g2.fill(p);
	}
	
	public static void main(String[] args) {
		new Heart();
	}
	
	private class VectorPanel extends Panel {
		public void paint(Graphics g) {
			Graphics2D g2 = (Graphics2D)g;
			g2.setColor(Color.red);
			g2.scale(3, 3);
			draw(g2);
		}	
			
	}
	
}