import { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { MenuItem, SubMenu } from "../components";
import Menu from "../components/Menu";

import "./Demo.stories.css";

export default {
  title: "Examples/Fixed Three Layer Menu (No Overlap)",
  component: Menu,
} as Meta<typeof Menu>;

export const FixedThreeLayerExample: StoryObj = {
  render: () => {
    const [position, setPosition] = React.useState({ x: 250, y: 250 });
    const targetDiv = React.useRef<HTMLDivElement>(null);
    const [show, setShow] = React.useState(false);
    
    return (
      <div className="demo-wrapper">
        <h1>✅ Fixed Three-Layer Menu (No Overlap)</h1>
        <p>
          <strong>Problem Fixed:</strong> All layers now use a unified coordinate system based on the global center.
          No more overlapping between layers!
        </p>
        
        <div
          onClick={() => setShow(!show)}
          onContextMenu={(e: React.MouseEvent<HTMLDivElement>) => {
            e.preventDefault();
            const offset = targetDiv.current?.getBoundingClientRect();
            if (!offset) return;
            setPosition({ x: e.clientX - offset.left, y: e.clientY - offset.top });
            setShow(true);
          }}
          className="menu-wrapper"
          style={{ width: "100%", height: "700px", position: "relative" }}
          ref={targetDiv}
        >
          <Menu
            show={show}
            innerRadius={60}
            outerRadius={120}
            centerX={position.x}
            centerY={position.y}
            maxLayers={3}
            animation="fade"
            animationTimeout={150}
          >
            {/* Layer 1 - Inner Ring */}
            <MenuItem 
              data={"item-1"} 
              onItemClick={() => console.log("Layer 1 - Item 1")}
              style={{ fill: '#ff6b6b' }}
            >
              L1-①
            </MenuItem>
            
            <MenuItem 
              data={"item-2"} 
              onItemClick={() => console.log("Layer 1 - Item 2")}
              style={{ fill: '#4ecdc4' }}
            >
              L1-②
            </MenuItem>
            
            {/* SubMenu to Layer 2 */}
            <SubMenu
              data={"submenu-layer2"}
              displayPosition="center"
              itemView="→ L2"
              displayView="← Back to L1"
              style={{ fill: '#45b7d1' }}
            >
              {/* Layer 2 - Middle Ring */}
              <MenuItem 
                data={"sub-item-1"} 
                onItemClick={() => console.log("Layer 2 - Item 1")}
                style={{ fill: '#96ceb4' }}
              >
                L2-①
              </MenuItem>
              
              <MenuItem 
                data={"sub-item-2"} 
                onItemClick={() => console.log("Layer 2 - Item 2")}
                style={{ fill: '#ffeaa7' }}
              >
                L2-②
              </MenuItem>
              
              {/* Deep SubMenu to Layer 3 */}
              <SubMenu
                data={"deep-submenu-layer3"}
                displayPosition="center"
                itemView="→ L3"
                displayView="← Back to L2"
                style={{ fill: '#dfe6e9' }}
              >
                {/* Layer 3 - Outer Ring (Should NOT overlap with Layer 2!) */}
                <MenuItem 
                  data={"deep-item-1"} 
                  onItemClick={() => console.log("Layer 3 - Item 1 ✅")}
                  style={{ fill: '#fd79a8' }}
                >
                  L3-①
                </MenuItem>
                
                <MenuItem 
                  data={"deep-item-2"} 
                  onItemClick={() => console.log("Layer 3 - Item 2 ✅")}
                  style={{ fill: '#a29bfe' }}
                >
                  L3-②
                </MenuItem>
                
                <MenuItem 
                  data={"deep-item-3"} 
                  onItemClick={() => console.log("Layer 3 - Item 3 ✅")}
                  style={{ fill: '#00b894' }}
                >
                  L3-③
                </MenuItem>
              </SubMenu>
              
              <MenuItem 
                data={"sub-item-4"} 
                onItemClick={() => console.log("Layer 2 - Item 4")}
                style={{ fill: '#fab1a0' }}
              >
                L2-④
              </MenuItem>
            </SubMenu>
            
            <MenuItem 
              data={"item-4"} 
              onItemClick={() => console.log("Layer 1 - Item 4")}
              style={{ fill: '#74b9ff' }}
            >
              L1-④
            </MenuItem>
          </Menu>
          
          {/* Visual Guide */}
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: 'rgba(255,255,255,0.9)',
            padding: '15px',
            borderRadius: '8px',
            fontSize: '14px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>🎯 Test Instructions</h3>
            <ol style={{ margin: 0, paddingLeft: '20px', color: '#666' }}>
              <li><strong>Right-click</strong> anywhere to open menu</li>
              <li>Click <strong>"→ L2"</strong> to open Layer 2</li>
              <li><strong>Observe:</strong> Layer 1 should still be visible</li>
              <li>Click <strong>"→ L3"</strong> to open Layer 3</li>
              <li><strong>✅ Verify:</strong> NO overlapping! Each layer has its own ring</li>
              <li>Use <strong>"← Back"</strong> buttons to return</li>
            </ol>
            
            <div style={{ marginTop: '15px', padding: '10px', background: '#f0f9ff', borderRadius: '5px', borderLeft: '4px solid #45b7d1' }}>
              <strong style={{ color: '#0369a1' }}>Expected Layout:</strong>
              <ul style={{ margin: '5px 0 0 0', paddingLeft: '20px', color: '#0369a1', fontSize: '12px' }}>
                <li>L1 (inner): radius 60-120</li>
                <li>L2 (middle): radius 120-180</li>
                <li>L3 (outer): radius 180-240</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  },
};
