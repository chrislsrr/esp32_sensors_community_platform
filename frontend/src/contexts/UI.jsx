// This context manage authenticated user
import React, { createContext, useContext, useReducer, useEffect } from "react";
import useSystemCtx from "../contexts/System";
import customProvider from "../configs/customProvider";
import {jwtDecode} from "jwt-decode";
import useUserStore from "../store/userStore";
import {isAuth, loginEmailPassword, register as registerUser } from "../apis/sensorSenseiAPI";
const UIContext = createContext();

const Default = {
  appLoaded: false,
  isAuth: false,
  user: null,
};


const loadUser = async (id) => {}

const UIReducer = (state, action) => {
  switch(action.type) {
    case "setAppLoaded":
      return { ...state, appLoaded: action.appLoaded };
    case "setIsAuth":
      return { ...state, isAuth: action.isAuth};
    case "setUser":
      return { ...state, user: action.user };
    case "logout":
      logout(action.authProvider);
      return { ...state, isAuth: false, user: null };
    case "setProperty":
      return { ...state, [action.property]: action.value };
    default:
      return { ...state };
  }
};

const login = async (authProvider, email, password) => {
  console.log("Login with", authProvider)
  switch(authProvider) {
    case "custom":
      return loginEmailPassword(email, password).then(async (token) => {
        localStorage.setItem("token", token);
        return token
      }).catch((e) => {
        console.log("fail")
        return false
      })
    default:
      return false
  }
};

const logout = (authProvider) => {
  switch(authProvider) {
    case "custom":
      localStorage.removeItem("token");
      console.log("custom")
      return 
    default:
      console.log("authProvider not found");
      break;
  }
};

const register = async (authProvider, pseudo, email, password) => {
  switch(authProvider) {
    case "custom":
      return registerUser(pseudo, email, password).then(async (token) => {
        return true;
      }).catch((e) => {
        return false
      })
    default:
      console.log("authProvider not found");
      break;
  }
};

const forgotPassword = async (authProvider, email) => {
  switch(authProvider) {
    case "custom":
      console.log("custom")
      return
    default:
      console.log("authProvider not found");
      break;
  }
};

const UIProvider = (props) => {
  const { children } = props;
  const [ UICtx, dispatch ] = useReducer(UIReducer, Default);
  const setUser = useUserStore((state) => state.setUser);	
  const setToken = useUserStore((state) => state.setToken);

  useEffect(() => {

    (async () => {
      const token = localStorage.getItem("token");
      if (token && await isAuth(token)) {
        const user = jwtDecode(token);
        setToken(token);
        setUser(user);
        dispatch({ type: "setIsAuth", isAuth: true });
      }
      dispatch({ type: "setAppLoaded", appLoaded: true });
    })();
  }, []);


  return (
    <UIContext.Provider value={[UICtx, dispatch]}>
      {children}
    </UIContext.Provider>
  );
}

const useUICtx = () => useContext(UIContext);

export default useUICtx;
export { UIProvider, loadUser, login, register, forgotPassword };