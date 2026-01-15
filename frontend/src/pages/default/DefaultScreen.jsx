import React, {useContext, useEffect, useState} from "react";
import useSystemCtx from "../../contexts/System";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { Button, Select, VStack } from "@chakra-ui/react";
const DefaultScreen = () => {
  const [ctx] = useSystemCtx();
  const {ThemeColor, theme} = ctx;



  const options = [{label: "opt1", value:"Option 1"}, {value:"Option 2"}, {value:"Option 3"}]

  return (
    <VStack w={"100%"}>
      <Button colorScheme="alternative" variant="solid">Button Chakra</Button>
      <Select w="50%" colorScheme="primary" placeholder="Select option" onChange={(e) => {console.log(options.find(option => option.value === e.target.value))}}>
        {options.map((option, index) => (
          <option key={index} value={option.value}>{option.value}</option>
        ))}
      </Select>
      <p style={{color: ThemeColor[theme].text}}>{theme}</p>
    </VStack>

  );

  
};



export default DefaultScreen;