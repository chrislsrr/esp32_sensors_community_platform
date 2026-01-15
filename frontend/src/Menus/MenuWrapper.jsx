import React from "react"
import SideMenu from "./SideMenu";
import { Outlet } from "react-router";
import useSystemCtx from "../contexts/System";
import TopMenu from "./TopMenu";
import { HStack, VStack } from "@chakra-ui/react";

const MenuWrapper = () => {
  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;

  const styles = {
    container: {
      display: "flex",
      flexDirection: "row",
      width: "100%"
    },
    content: {
      width: "100%",
      color: ThemeColor[theme].background,
    }
  }
  return (
    <HStack width={"100%"} align={"stretch"} spacing={0}>
      <SideMenu />
      <VStack width={"100%"}>
        <TopMenu />
        <Outlet />
      </VStack>
    </HStack>
  )
};

export default MenuWrapper;