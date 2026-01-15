import React from "react";
import useUICtx from "../contexts/UI";
import { Navigate } from "react-router-dom";
const Protected = (props) => {
  const { children } = props;
  const [ui] = useUICtx()
  
  if(!ui.appLoaded) return (<></>); 
  console.log("choose", ui.isAuth, ui.appLoaded);
  return ui.isAuth ? children : <Navigate to="/login" />
  
};

export default Protected;