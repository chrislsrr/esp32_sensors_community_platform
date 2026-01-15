import React, {useContext, useEffect} from "react";
import useSystemCtx from "../contexts/System";
import MenuLink from "../components/MenuLink";
import { faHouse, faLaptopCode } from "@fortawesome/free-solid-svg-icons";
import { Heading, VStack, StackDivider, Text } from "@chakra-ui/react";
import useAppCtx from "../contexts/System";
import useUICtx from "../contexts/UI";
const SideMenu = () => {
  const [appCtx] = useAppCtx();
  const [ui] = useUICtx();

  const {theme, ThemeColor} = appCtx;

  const menuStyles = {
    width: appCtx.isMenuOpen ? 250 : 50, // Adjust the values as needed
    transition: "width 0.3s ease", // Adjust the duration and easing function as needed
  };

  return (
    <VStack style={{ ...menuStyles }} spacing={8} width={250} bg={"alternative.500"}>
      {appCtx.isMenuOpen ? 
        <Heading textAlign="center" color={ThemeColor[theme].alternative.text}>Sensor Sensei</Heading>
      : null}
      <VStack 
        width="100%"
        height="100%"
        spacing={4}
        mt={4} 
        overflow={"scroll"}
        divider={<StackDivider alignSelf="center" width="80%" borderColor={ThemeColor[theme].secondary.base} />}
      >
        <MenuLink to="/dashboard" text="Home" colorScheme="secondary" icon={faHouse} iconOnly={!appCtx.isMenuOpen}/>
        {/* {ui.isAuth ? <MenuLink to="default" colorScheme="secondary" text="default" icon={faLaptopCode} iconOnly={!appCtx.isMenuOpen}/> : null} */}
        {ui.isAuth ? <MenuLink to="my_devices" colorScheme="secondary" text="Mes Appareils" icon={faLaptopCode} iconOnly={!appCtx.isMenuOpen}/> : null}
        

      </VStack>
      {appCtx.isMenuOpen ? <Text color={ThemeColor[theme].alternative.text}>version {process.env.APP_VERSION}</Text> : null}
    </VStack>
  );
}

export default SideMenu;