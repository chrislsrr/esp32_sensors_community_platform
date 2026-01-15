import React from "react"
import { Input, InputGroup, InputLeftAddon, InputRightAddon, InputLeftElement, InputRightElement, Text, VStack } from '@chakra-ui/react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useSystemCtx from "../../../contexts/System";
const _Input = (props) => {
  const {
    label = "",
    placeholder = "",
    value = "",
    size = "md",
    onChange = () => {},
    type = "text",
    colorScheme = null,
    variant='outline',
    leftAddon = null,
    leftIcon = null,
    rightAddon = null,
    rightIcon = null,
    width = "100%",
    isInvalid = false,
    isDisabled = false,
  } = props

  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;
  const _theme = ThemeColor[theme];

  return (
    <VStack align={"start"} w={width}>
      {label && <Text color={_theme.text}>{label} : </Text>}
      <InputGroup>
      {leftAddon && <InputLeftAddon color={_theme.text}>{leftAddon}</InputLeftAddon>}
      {leftIcon && <InputLeftElement><FontAwesomeIcon icon={leftIcon} color={"grey"}/></InputLeftElement>}
      <Input
        colorScheme={colorScheme}
        isInvalid={isInvalid}
        isDisabled={isDisabled}
        label={label} 
        placeholder={placeholder} 
        size={size} 
        onChange={onChange} 
        value={value} 
        variant={variant} 
        type={type}
        borderColor={_theme.text}
        textColor={_theme.text}
        _placeholder={{color: "grey"}}
        _hover={{borderColor: _theme.primary.dark}}
        focusBorderColor={_theme.primary.base}
      />
      {rightIcon && <InputRightElement><FontAwesomeIcon icon={rightIcon} color={"grey"} /></InputRightElement>}
      {rightAddon && <InputRightAddon color={_theme.text}>{rightAddon}</InputRightAddon>}
    </InputGroup>
    </VStack>
    
  );
}

export default _Input;