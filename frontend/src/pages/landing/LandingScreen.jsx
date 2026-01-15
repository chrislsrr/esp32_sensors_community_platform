import { VStack } from "@chakra-ui/layout";
import React from "react";
import { Button } from "@chakra-ui/react";
import useAppCtx from "../../contexts/System";
import { useNavigate } from "react-router-dom";

const LandingScreen = (props) => {
  const navigate = useNavigate();
  const [appCtx] = useAppCtx();

  const {theme, ThemeColor} = appCtx;
  const _theme = ThemeColor[theme];

  return (
    <VStack width={"100%"} height={"100%"} align={"center"} justify={"center"}>
      <Button onClick={() => navigate("/dashboard")} colorScheme="primary" rounded={15} variant="solid">Aller au dashboard</Button>
    </VStack>
  );
};

export default LandingScreen;