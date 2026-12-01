import java.awt.BasicStroke;
import java.awt.Frame;
import java.awt.Graphics2D;
import java.awt.Shape;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;
import java.awt.geom.AffineTransform;
import java.awt.geom.Ellipse2D;
import java.awt.image.BufferStrategy;
import java.util.Calendar;
import java.awt.geom.Line2D;

public class ClockSkeleton extends Frame {
	private int clockRadius = 80;
	private boolean done = false;
	
	public ClockSkeleton() {
		super.setTitle("Clock");
		setSize(640,480);
		setResizable(false);
			
	    addWindowListener
	    (
	    	new WindowAdapter() 
	    	{
	    		public void windowClosing(WindowEvent e) 
	    		{
	    			done = true;
	    		}
	    	}
	    );	
	    
	    setVisible(true);
	}
	
	public boolean isDone() {
		return done;
	}
	
	private double getAngleForSeconds() {
		//60 seconds --> 6 degree per second
		double angle=0;	
		int seconds = getSeconds();
		int angleInDegree = seconds * 6;
		angle = Math.toRadians(angleInDegree);
		return -angle;
	}
	
	
	private double getAngleForMinutes() {
		double angle=0;
		//calc angle for minutes	
		int minutes = getMinutes();
		int angleInDegree = minutes * 6;
		angle = Math.toRadians(angleInDegree);
		return -angle;
	}
	
	private double getAngleForHours() {
		double angle=0;
		//calculate angle by taking into account 
		//the minutes and hours
		// 12 hours --> 30 degree per hour, plus 0.5 degree per minute
		double angleInDegree = getHours() * 30 + getMinutes() * 0.5;
		angle = Math.toRadians(angleInDegree);
		return -angle;
	}
	
	private int getSeconds() {
		return Calendar.getInstance().get(Calendar.SECOND);
	}
	
	private int getMinutes() {
		return Calendar.getInstance().get(Calendar.MINUTE);
	}
	
	private int getHours() {
		return Calendar.getInstance().get(Calendar.HOUR);
	}
	
	private void setYUp (Graphics2D g2d) {
		AffineTransform yUp =
			new AffineTransform();
			yUp.setToScale(1,-1);
			AffineTransform translate =
			new AffineTransform();
			translate.setToTranslation(0,getHeight());
			yUp.preConcatenate(translate);
			g2d.transform(yUp);	
	}
	
	public void paintClock(Graphics2D g2d) {
		setYUp(g2d);

		g2d.clearRect(0, 0, getWidth(), getHeight());

		// Clock
		AffineTransform clockTranslation = new AffineTransform();
		clockTranslation.setToTranslation(getWidth()/2, getHeight()/2);

		Shape clock = new Ellipse2D.Float(-clockRadius, -clockRadius, 2 * clockRadius, 2 * clockRadius);
		Shape transClock = clockTranslation.createTransformedShape(clock);
		g2d.draw(transClock);
		
		// Seconds
		Shape secondsHand = new Line2D.Double(0, 0, 0, clockRadius);
		
		AffineTransform secondsHandRot = new AffineTransform();
		secondsHandRot.setToRotation(getAngleForSeconds());
		
		secondsHandRot.preConcatenate(clockTranslation);

		Shape transSecondsHand = secondsHandRot.createTransformedShape(secondsHand);
		g2d.draw(transSecondsHand);

		// Minutes
		Shape minutesHand = new Line2D.Double(0, 0, 0, clockRadius);

		AffineTransform minutesHandRot = new AffineTransform();
		minutesHandRot.setToRotation(getAngleForMinutes());

		minutesHandRot.preConcatenate(clockTranslation);
		
		Shape transMinutesHand = minutesHandRot.createTransformedShape(minutesHand);
		g2d.draw(transMinutesHand);

		// Hours
		Shape hoursHand = new Line2D.Double(0, 0, 0, clockRadius / 2);

		AffineTransform hoursHandRot = new AffineTransform();
		hoursHandRot.setToRotation(getAngleForHours());

		hoursHandRot.preConcatenate(clockTranslation);

		Shape transHoursHand = hoursHandRot.createTransformedShape(hoursHand);
		g2d.draw(transHoursHand);
	}
	
	public static void main(String[] args) {
		 // Create our component
		 ClockSkeleton c = new ClockSkeleton();

		 // Show our window
		 c.setVisible(true);

		 // Create a general double-buffering strategy
		 c.createBufferStrategy(2);
		 BufferStrategy strategy = c.getBufferStrategy();

		 // Render loop
		 while (!c.isDone()) {
            //Get graphics object for back buffer        
		    Graphics2D g2d = (Graphics2D)strategy.getDrawGraphics();
		    // Draw to graphics
		    c.paintClock(g2d);
		    
		    strategy.show();
		 }

		 // Dispose the window
		 c.setVisible(false);
		 c.dispose();
		 
	}
}
