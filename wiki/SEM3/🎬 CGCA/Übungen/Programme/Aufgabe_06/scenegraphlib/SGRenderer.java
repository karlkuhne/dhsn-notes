/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package scenegraphlib;

import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.Image;
import scenegraphlib.nodes.SGTransform;
import scenegraphlib.nodes.SGShape;
import scenegraphlib.nodes.SGNode;
import java.awt.geom.AffineTransform;

/**
 * This class enables the rendering of the scene graph.
 * For this purpose, the graphics object of the rendering buffer and the root node of the scene graph are required.
 * 
 * @author AV
 */
public class SGRenderer {
    
    SGNode scene =null;
    
    Image renderingBuffer = null;
    int imageWidth, imageHeight = 0;
    Graphics2D graphics = null;
    
    final static AffineTransform identity = new AffineTransform();
    
    public SGRenderer() {}
    
    public SGRenderer(SGNode sceneRoot, Image buffer) {
        setScene(sceneRoot);
        setRenderingBuffer(buffer);
    }
    
    
    public void setRenderingBuffer(Image buffer) {
        this.renderingBuffer = buffer;
        this.imageWidth = buffer.getWidth(null);
        this.imageHeight = buffer.getHeight(null);
        this.graphics = (Graphics2D)buffer.getGraphics();
    }
    
    public Image getRenderingBuffer() {
        return renderingBuffer;
    }
    
    public void setScene(SGNode sceneRoot) {
        this.scene = sceneRoot;
    }
    
    public SGNode getScene() {
        return scene;
    }
    
    public void renderScene() {
        //clear buffer
        graphics.setBackground(Color.BLACK);
        graphics.clearRect(0,0,imageWidth, imageHeight);
        
        //traverse scene graph for rendering
        if (scene!=null) traverseSG(scene, identity);
    }
            
    private void traverseSG(SGNode node, AffineTransform oldTransform) {
		if (node instanceof SGTransform) {
			
			//the node is of type SGTransform
			SGTransform transNode = (SGTransform)node;
                        
			//create a copy of the current node's transform
			//name the copy newTransform
			AffineTransform newTransform = (AffineTransform)transNode.getTransform().clone();
			
			//(pre)concatenate oldTransform to newTransform
			newTransform.preConcatenate(oldTransform);
			
			//Traverse all of the current node's children
			for (SGNode n: transNode.getChildren()) {
				traverseSG(n,newTransform);
			}	
		} else {
			//The node is of type shape
			//draw shape with transform by calling renderShape
			renderShape((SGShape)node,oldTransform);
		}		

	}
        
	private void renderShape(SGShape sn, AffineTransform at) {
            if (this.graphics!=null) {
                graphics.setPaint(sn.getPaint());                
                graphics.fill(at.createTransformedShape(sn.getShape()));
            }
	}        
}
