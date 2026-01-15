import React from "react";
import { Switch } from '@chakra-ui/react';
import useSystemCtx from "../../../contexts/System";
const _Switch = (props) => {
  const {
    id = null,
    onChange = () => {},
    isChecked = false,
    size = "md",
  } = props 

  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;

  return (
    <Switch 
      sx={{ 'span.chakra-switch__track:not([data-checked])': { backgroundColor: "grey" }, 'span.chakra-switch__track[data-checked]': { backgroundColor: ThemeColor[theme].primary.base } }} 
      id={id} 
      onChange={onChange} 
      isChecked={isChecked} 
      size={size}
    />
  )
};

export default _Switch;