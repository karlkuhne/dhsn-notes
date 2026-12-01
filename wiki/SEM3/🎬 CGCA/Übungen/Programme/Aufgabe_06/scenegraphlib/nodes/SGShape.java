/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package scenegraphlib.nodes;

import java.awt.Color;
import java.awt.Paint;
import java.awt.Shape;

/**
 * This node type represents a geometric shape 
 * and additionaly contains information about the appearance of the shape.
 *
 * @author AV
 */
	public class SGShape extends SGNode {
		private Shape shape=null;
                private Paint paint=Color.YELLOW;
		
		public SGShape(Shape s) {
			this.shape=s;
		}
		
		public void setShape(Shape s) {
			this.shape =s;
		}
		
		public Shape getShape() {
			return shape;
		}
                
                public void setColor(Paint p) {
                    this.paint=p;
                }
                
                public Paint getPaint() {
                    return paint;
                }
	}
