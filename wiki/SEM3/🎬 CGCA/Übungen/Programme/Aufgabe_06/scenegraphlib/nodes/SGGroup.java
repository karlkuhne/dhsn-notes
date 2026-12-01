/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package scenegraphlib.nodes;

import java.util.ArrayList;
import java.util.List;

/**
 * This node type allows for grouping child nodes.
 * Since it is abstract, it cannot be directly instantiated.
 *
 * @author AV
 */
	public abstract class SGGroup extends SGNode{
		private List<SGNode> children=new ArrayList<SGNode>();
		
		
		public void addChild(SGNode child) {
			children.add(child);
		}
		
		public List<SGNode> getChildren() {
			return children;
		}		
	}