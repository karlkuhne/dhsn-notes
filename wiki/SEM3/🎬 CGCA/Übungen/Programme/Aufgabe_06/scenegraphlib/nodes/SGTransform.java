/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package scenegraphlib.nodes;

import java.awt.geom.AffineTransform;

/**
 * This node type represents a special group node 
 * which contains a transformation matrix.
 *
 * @author AV
 */
	public class SGTransform extends SGGroup {
		//identity matrix
		private AffineTransform transform = null;
		
		public SGTransform() {
			this.transform = new AffineTransform();
		}
		
		public SGTransform (AffineTransform at) {
			this.transform=at;
		}
		
		public void setTransform(AffineTransform at) {
			this.transform=at;
		}
		
		public AffineTransform getTransform() {
			return transform;
		}
	}
