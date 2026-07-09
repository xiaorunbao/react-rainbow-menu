import { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { MenuItem, SubMenu } from "../components";
import Menu from "../components/Menu";

import "./Demo.stories.css";

export default {
  title: "Examples/Three Layer Menu",
  component: Menu,
} as Meta<typeof Menu>;

export const ThreeLayerExample: StoryObj = {
  render: () => {
    const [position, setPosition] = React.useState({ x: 200, y: 200 });
    const targetDiv = React.useRef<HTMLDivElement>(null);
    const [show, setShow] = React.useState(false);
    
    return (
      <div className="demo-wrapper">
        <h1>Three-Layer Radial Menu Example</h1>
        <p>
          This example demonstrates the new 3-layer navigation system.
          Click on "Sub Menu" to open layer 2, then click on "Deep Sub" to open layer 3.
          Notice that layer 2 remains visible when layer 3 is shown!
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
          style={{ width: "100%", height: "600px" }}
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
            <MenuItem data={"item-1"} onItemClick={() => console.log("Item 1")}>
              Item 1
            </MenuItem>
            <MenuItem data={"item-2"} onItemClick={() => console.log("Item 2")}>
              Item 2
            </MenuItem>
            
            <SubMenu
              data={"submenu-1"}
              displayPosition="center"
              itemView="Sub Menu"
              displayView="← Back"
            >
              <MenuItem data={"sub-1"} onItemClick={() => console.log("Sub Item 1")}>
                Sub 1
              </MenuItem>
              <MenuItem data={"sub-2"} onItemClick={() => console.log("Sub Item 2")}>
                Sub 2
              </MenuItem>
              
              <SubMenu
                data={"deep-submenu"}
                displayPosition="center"
                itemView="Deep Sub"
                displayView="← Back"
              >
                <MenuItem data={"deep-1"} onItemClick={() => console.log("Deep Item 1")}>
                  Deep 1
                </MenuItem>
                <MenuItem data={"deep-2"} onItemClick={() => console.log("Deep Item 2")}>
                  Deep 2
                </MenuItem>
                <MenuItem data={"deep-3"} onItemClick={() => console.log("Deep Item 3")}>
                  Deep 3
                </MenuItem>
              </SubMenu>
            </SubMenu>
            
            <MenuItem data={"item-4"} onItemClick={() => console.log("Item 4")}>
              Item 4
            </MenuItem>
          </Menu>
        </div>
      </div>
    );
  },
};

export const CustomMaxLayers: StoryObj = {
  render: () => {
    const [position, setPosition] = React.useState({ x: 200, y: 200 });
    const targetDiv = React.useRef<HTMLDivElement>(null);
    const [show, setShow] = React.useState(false);
    
    return (
      <div className="demo-wrapper">
        <h1>Custom Max Layers (2 layers only)</h1>
        <p>This example limits the menu to 2 layers using maxLayers prop.</p>
        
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
          style={{ width: "100%", height: "500px" }}
          ref={targetDiv}
        >
          <Menu
            show={show}
            innerRadius={50}
            outerRadius={100}
            centerX={position.x}
            centerY={position.y}
            maxLayers={2}
            animation="scale"
          >
            <MenuItem>Layer 1 - A</MenuItem>
            <MenuItem>Layer 1 - B</MenuItem>
            <SubMenu displayPosition="bottom" itemView="Go Deep">
              <MenuItem>Layer 2 - X</MenuItem>
              <MenuItem>Layer 2 - Y</MenuItem>
              <SubMenu displayPosition="center" itemView="Cannot go deeper (maxLayers=2)">
                <MenuItem>This won't show</MenuItem>
                <MenuItem>Max layers reached</MenuItem>
              </SubMenu>
            </SubMenu>
            <MenuItem>Layer 1 - C</MenuItem>
          </Menu>
        </div>
      </div>
    );
  },
};