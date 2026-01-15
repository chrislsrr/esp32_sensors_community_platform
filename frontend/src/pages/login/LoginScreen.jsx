import React, {useState} from "react";
import useSystemCtx from "../../contexts/System";
import { VStack, Text, HStack, Heading, FormControl, FormLabel, useToast, Button } from "@chakra-ui/react";
import Input from "../../components/chakra/input/Input";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import useUICtx, { login } from "../../contexts/UI";
import { useNavigate } from "react-router-dom";
import useUserStore from "../../store/userStore";
import { jwtDecode } from "jwt-decode";

const LoginScreen = () => {
  const [ctx] = useSystemCtx();
  const [,dispatch] = useUICtx();
  const {ThemeColor, theme, authProvider} = ctx;
  const _theme = ThemeColor[theme];
  const navigate = useNavigate();
  const toast = useToast()

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("ccj@gmail.com");
  const [password, setPassword] = useState("string");
  const setUser = useUserStore((state) => state.setUser)
  const setToken = useUserStore((state) => state.setToken)

  const onConnectEmailAndPassword = async () => {
    setLoading(true);
    const res = await login(authProvider, email, password);
    setLoading(false);
    res ? (() => {
      if(authProvider === "custom") dispatch({type: "setProperty", property: "token", value: res})
      dispatch({type: "setProperty", property: "isAuth", value: true})
      setToken(res);
      setUser(jwtDecode(res));
      toast({
        position: 'top-right',
        title: "Connection successful",
        status: "success",
        isClosable: true,
        duration: 1000,
      })
      navigate("/dashboard")
    })() : (() => {
      toast({
        position: 'top-right',
        title: "Email/Password incorrect",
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

      <Heading color={_theme.text}>Sign In</Heading>
      <FormControl>
        <FormLabel color={_theme.text}>Email address</FormLabel>
        <Input colorScheme="primary" leftIcon={faEnvelope} type='email' placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)}/>
        {/* <FormHelperText color={"grey"}>We'll never share your email.</FormHelperText> */}
      </FormControl>
      <FormControl>
        <FormLabel color={_theme.text}>Password</FormLabel>
        <Input leftIcon={faLock} type='password' placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)}/>
      </FormControl>
      <HStack w={"100%"} justify={"flex-end"}>
        <Button onClick={() => navigate("/forgot")} colorScheme="alternative" variant="link">Forgot Password ?</Button>
      </HStack>
      <Button w={"100%"} onClick={() => onConnectEmailAndPassword()} isLoading={loading} loadingText="Connecting..." colorScheme="primary" rounded={15}>Connect</Button>
      <HStack w={"100%"} mt={4}>
        <Text color={_theme.text}>Don't have an account?</Text>
        <Button onClick={() => navigate("/register")} colorScheme="primary" variant="link">Sign Up</Button>
      </HStack>
 

      </VStack>
      
    </VStack>);
};
export default LoginScreen