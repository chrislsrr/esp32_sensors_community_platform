import React, {useState} from "react";
import useSystemCtx from "../../contexts/System";
import { VStack, Text, HStack, Heading, FormControl, FormLabel, useToast, Button } from "@chakra-ui/react";
import Input from "../../components/chakra/input/Input";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { login } from "../../contexts/UI";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../../contexts/UI";
const ForgotPasswordScreen = () => {
  const [ctx] = useSystemCtx();
  const {ThemeColor, theme, authProvider} = ctx;
  const _theme = ThemeColor[theme];
  const navigate = useNavigate();
  const toast = useToast()

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("ch.leseurre@gmail.com");

  const onForgotPassword = async () => {
    setLoading(true);
    const res = await forgotPassword(authProvider, email);
    setLoading(false);
    res ? (() => {
      toast({
        position: 'top-right',
        title: "Email envoyé",
        status: "success",
        isClosable: true,
        duration: 1000,
      })
      // navigate("/dashboard")
    })() : (() => {
      toast({
        position: 'top-right',
        title: "An error occured",
        status: "error",
        isClosable: true,
        duration: 1000,
      })
    })()
  };

  return (
    <VStack 
      bg={_theme.darkerBackground} 
      w={"100%"} 
      spacing={4}
      justifyContent={"center"}
    >
      <VStack
        bg={_theme.background}
        w={"30%"}
        spacing={4}
        p={8}
        borderRadius={8}
      >

      <Heading color={_theme.text}>Forgot Password</Heading>
      <FormControl>
        <FormLabel color={_theme.text}>Email address</FormLabel>
        <Input colorScheme="primary" leftIcon={faEnvelope} type='email' placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)}/>
        {/* <FormHelperText color={"grey"}>We'll never share your email.</FormHelperText> */}
      </FormControl>
      
      <Button w={"100%"} onClick={() => onForgotPassword()} isLoading={loading} loadingText="Sending..." colorScheme="primary" rounded={15}>Send</Button>


      </VStack>
      
    </VStack>);
};
export default ForgotPasswordScreen;