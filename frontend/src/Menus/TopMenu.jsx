import React, {useState, useEffect} from "react";
import useUICtx from "../contexts/UI";
import { HStack, Text } from "@chakra-ui/react";
import useSystemCtx from "../contexts/System";
import { HamburgerIcon, MoonIcon, SunIcon } from "@chakra-ui/icons";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useColorMode } from "@chakra-ui/react";

const TopMenu = ()  => {
  const [appCtx, dispatchApp] = useSystemCtx();
  const {theme, ThemeColor, authProvider}= appCtx;

  const [ui, dispatchUI] = useUICtx();
  const navigate = useNavigate();

  const { colorMode, toggleColorMode } = useColorMode()
  const [menuOpen, setMenuOpen] = useState(appCtx.isMenuOpen);

  useEffect(() => {
    dispatchApp({"type": "setIsMenuOpen", isMenuOpen: menuOpen})
  }, [menuOpen])
  
  const handleChangeMenu = () => {
    setMenuOpen(!menuOpen);
  }


  return (
    <HStack width={"100%"} pt={2} pb={2} justify={"space-between"} pr={4} bg={ThemeColor[theme].background}>
      <HStack p={2}>
        <HamburgerIcon color={ThemeColor[theme].text} onClick={() => handleChangeMenu()} cursor={"pointer"} boxSize={6} />
      </HStack>

      <HStack p={2} spacing={4}>
        { colorMode === "light" ? <SunIcon color={ThemeColor[theme].text} onClick={() => toggleColorMode()} cursor={"pointer"} boxSize={6} /> 
        : colorMode === "dark" ? <MoonIcon color={ThemeColor[theme].text} onClick={() => toggleColorMode()} cursor={"pointer"} boxSize={6} /> : null}
        
        {ui.isAuth ? 
          <Button onClick={() => {dispatchUI({"type": "logout", authProvider: authProvider}); dispatchUI({"type": "setProperty", property: "isAuth", value: false})}} background="red" color="white" rounded={15} variant="solid">Se déconnecter</Button>
        : 
          <>
            {(authProvider === "firebase" || authProvider === "supabase" || authProvider === "custom") && <Button onClick={() => navigate("/register")} colorScheme="secondary"  rounded={15} variant="outline">S'inscrire</Button>}

            {(authProvider === "firebase" || authProvider === "supabase" || authProvider === "custom") && <Button onClick={() => navigate("/login")} colorScheme="primary"  rounded={15} variant="solid">Se connecter</Button>}
          </>
        }
      </HStack>
    </HStack>
  )
};

export default TopMenu;
