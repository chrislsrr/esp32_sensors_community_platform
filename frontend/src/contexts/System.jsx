// This context manage authenticated user
import React, { createContext, useContext, useReducer, useEffect } from "react";
import ThemeColor from "../configs/ThemeColor";
import { useColorMode } from "@chakra-ui/react";

const SystemContext = createContext();

const Default = {
  isMenuOpen: JSON.parse(localStorage.getItem("isMenuOpen")) ?? true,
  theme: "light",
  ThemeColor: ThemeColor["colors"],
  authProvider: process.env.AUTH_PROVIDER, // firebase | supabase | custom
};

const SystemReducer = (state, action) => {
  switch(action.type) {
    case "setIsMenuOpen":
      return { ...state, isMenuOpen: action.isMenuOpen };
    case "setTheme":
      return { ...state, theme: action.theme};
    default:
      return { ...state };
  }
};

const SystemProvider = (props) => {
  const { children } = props;
  const [ SystemCtx, dispatch ] = useReducer(SystemReducer, Default);
  const { colorMode } = useColorMode()


  useEffect(() => {
    dispatch({ type: "setTheme", theme: colorMode ?? "light" });
  }, [colorMode])

  useEffect(() => {
    localStorage.setItem("isMenuOpen", SystemCtx.isMenuOpen);
  }, [SystemCtx.isMenuOpen]);

  return (
    <SystemContext.Provider value={[SystemCtx, dispatch]}>
      {children}
    </SystemContext.Provider>
  );
}

const useSystemCtx = () => useContext(SystemContext);

export default useSystemCtx;
export { SystemProvider };