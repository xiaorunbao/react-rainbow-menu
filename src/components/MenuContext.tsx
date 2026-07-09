import React from "react";
import { MenuContextData } from "./types";

export interface MenuContextType {
  data: MenuContextData;
  pushMenu: (menuId: string) => void;
  popMenu: () => void;
  getLayerIndex: (menuId: string) => number;
  selectItem: (itemId: string) => void;
  clearSelection: () => void;
}

export const MenuContext = React.createContext<MenuContextType | null>(null);