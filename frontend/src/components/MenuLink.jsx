import React, {useEffect, useState} from "react";
import useSystemCtx from "../contexts/System";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "@chakra-ui/react";
const MenuLink = (props) => {
  const {
    to, 
    text, 
    icon, 
    colorScheme = null, 
    iconOnly = false
  } = props;
  
  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;
  const [isIconOnly, setIsIconOnly] = useState(iconOnly);

  useEffect(() => {
    setIsIconOnly(iconOnly);
  }, [iconOnly]);
  
  return (
    <Link to={to} >
     {isIconOnly && icon ? (
        <FontAwesomeIcon icon={icon} color={ThemeColor[colorScheme]["500"]} />
      ) : (
        <Button
          leftIcon={<FontAwesomeIcon icon={icon} color={ThemeColor[colorScheme]["500"]} />}
          rounded={15}
          variant="link"
          colorScheme={colorScheme}
        >
          {text}
        </Button>
      )}
      
    </Link>
  );
}

export default MenuLink;