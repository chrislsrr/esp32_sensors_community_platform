import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "../src/assets/styles/index.css";
import { SystemProvider } from "./contexts/System";
import { UIProvider } from './contexts/UI';
import { ChakraProvider, ColorModeScript, extendTheme } from '@chakra-ui/react';
import ThemeColor from './configs/ThemeColor';

/**
 * Default color mode seems not working...
 */
const defaultColorMode = process.env.DEFAULT_THEME_COLOR ?? "light";

const config = {
  useSystemColorMode: false,
  initialColorMode: defaultColorMode,
  
}
/**
 * ...Have to do mystic thing
 */
if (localStorage.getItem("chakra-ui-color-mode") === null) {
  localStorage.setItem("chakra-ui-color-mode", defaultColorMode);
}

const theme = extendTheme({colors: ThemeColor.colors, config});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ColorModeScript initialColorMode={defaultColorMode} />
    <ChakraProvider theme={theme}>
      <SystemProvider>
          <UIProvider>
              <App />
          </UIProvider>
      </SystemProvider>
    </ChakraProvider>
  </React.StrictMode>,
)
