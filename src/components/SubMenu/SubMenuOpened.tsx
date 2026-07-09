import React from "react";
import { MenuContext, MenuContextType } from "../MenuContext";
import MenuDisplay from "../MenuDisplay";
import { SubMenuOpenedProps } from "../types";

export const SubMenuOpened = ({
  __myMenuId,
  __parentMenuId,
  __layerIndex,
  displayPosition,
  children,
  displayView,
  onDisplayClick,
}: SubMenuOpenedProps) => {
  const { data, popMenu } = React.useContext(MenuContext) as MenuContextType;
  const myMenuId = __myMenuId as string;
  const parentMenuId = __parentMenuId as string;
  const layerIndex = __layerIndex as number ?? 1;

  const numOfChildren = React.Children.count(children);
  if (numOfChildren < 2) {
    throw new Error("RadialMenu must have at least 2 children");
  }
  
  const angleStep = (2 * Math.PI) / numOfChildren;
  
  return (
    <>
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          let prop = {
            __index: index,
            __angleStep: angleStep,
            __parentMenuId: myMenuId,
            __layerIndex: layerIndex,
          };
          return React.cloneElement(child, prop);
        }
        return child;
      })}
      <MenuDisplay
        __parentMenuId={myMenuId}
        __layerIndex={layerIndex}
        position={displayPosition}
        onClick={(event, position) => {
          onDisplayClick?.(event, position);
          popMenu();
        }}
      >
        {displayView}
      </MenuDisplay>
    </>
  );
};