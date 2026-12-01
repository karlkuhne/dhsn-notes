import java.awt.BasicStroke;
import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.Frame;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.Panel;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.awt.geom.Area;
import java.awt.geom.Ellipse2D;
import java.awt.geom.Path2D;
import java.awt.geom.Rectangle2D;

public class Verity extends Frame {
	public Verity() {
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
		Area verity = new Area(new Ellipse2D.Float(50, 25, 100, 100));
		Path2D mouth = new Path2D.Float();

		mouth.moveTo(100, 75);
		mouth.lineTo(170, 40);
		mouth.lineTo(170, 110);
		mouth.closePath();

		verity.subtract(new Area(mouth));

		g2.setColor(Color.yellow);
		g2.fill(verity);
	}

	public void drawCap(Graphics2D g2) {
		g2.setColor(Color.black);
		g2.fill(new Rectangle2D.Float(78, 2, 44, 24));
		g2.fill(new Ellipse2D.Float(62, 20, 76, 12));
	}
	
	public static void main(String[] args) {
		new Verity();
	}
	
	private class VectorPanel extends Panel {
		public void paint(Graphics g) {
			Graphics2D g2 = (Graphics2D)g;
			g2.scale(3, 3);
			draw(g2);
			drawCap(g2);
		}	
	}
}