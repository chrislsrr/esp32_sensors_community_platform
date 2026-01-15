import { RouterProvider } from "react-router-dom";
import DefaultRouter from "./router/DefaultRouter";
import useSystemCtx from "./contexts/System";
import useUICtx from "./contexts/UI";
import React, { useState, useEffect } from "react";
import { Spinner } from "@chakra-ui/spinner";
import { HStack } from "@chakra-ui/layout";
const App = () => {
  const [ctx] = useSystemCtx();
  const [ui] = useUICtx();
  const {theme, ThemeColor} = ctx;

  const [appLoaded, setAppLoaded] = useState(false)

  useEffect(() => {
    setAppLoaded(ui.appLoaded)
  }, [ui.appLoaded])


  const style = {
    container: {
      display: "flex",
      flexDirection: "row",
      width: "100%",
      height: "100vh",
      backgroundColor: ThemeColor[theme].darkerBackground
    }
  }


  return (
    <div style={style.container}>
      { appLoaded ? <RouterProvider router={DefaultRouter} /> : 
      <HStack width={"100%"} height={"100%"} justify={"center"} align={"center"}>
        <Spinner
          thickness='4px'
          speed='0.65s'
          emptyColor='gray.200'
          color='blue.500'
          size='xl'
        />
      </HStack>}
        
    </div>
    
  )
}

export default App