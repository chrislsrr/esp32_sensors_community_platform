import { VStack, FormControl, FormLabel, Heading, HStack, Button, Text, useToast } from "@chakra-ui/react";
import React, { useState } from "react";
import Input from "../../components/chakra/input/Input";
import { faEnvelope, faLock, faUser } from "@fortawesome/free-solid-svg-icons";
import useSystemCtx from "../../contexts/System";
import { useNavigate } from "react-router-dom";
import { register } from "../../contexts/UI";

const RegisterScreen = () => {
  const [ctx] = useSystemCtx();
  const {ThemeColor, theme, authProvider} = ctx;
  const _theme = ThemeColor[theme];
  const toast = useToast();
  const navigate = useNavigate();


  const [loading, setLoading] = useState(false);
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSignUpEmailAndPassword = async () => {
    setLoading(true);
    const res = await register(authProvider, pseudo, email, password);
    setLoading(false);
    console.log(res)
    res ? (() => {
      toast({
        position: 'top-right',
        title: "Sign up successful",
        status: "success",
        isClosable: true,
        duration: 1000,
      })
      // navigate("/dashboard")
    })() : (() => {
      toast({
        position: 'top-right',
        title: "Oops, an error occured",
        status: "error",
        isClosable: true,
        duration: 1000,
      })
    })()
  }

  return (
    <VStack
     w={"100%"}
     spacing={4}
     padding={4}
     bg={_theme.darkerBackground}
     justifyContent={"center"}
    >
      <VStack
        w={"30%"}
        bg={_theme.background}
        p={8}
        borderRadius={8}
        spacing={4}
      >
        <Heading color={_theme.text}>Sign Up</Heading>
        <FormControl w={"100%"}>
          <FormLabel color={_theme.text}>Pseudo</FormLabel>
          <Input colorScheme="primary" leftIcon={faUser} type='text' placeholder='Enter your pseudo' value={pseudo} onChange={(e) => setPseudo(e.target.value)}/>
          {/* <FormHelperText color={"grey"}>We'll never share your email.</FormHelperText> */}
        </FormControl>
        <FormControl w={"100%"}>
          <FormLabel color={_theme.text}>Email address</FormLabel>
          <Input colorScheme="primary" leftIcon={faEnvelope} type='email' placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)}/>
          {/* <FormHelperText color={"grey"}>We'll never share your email.</FormHelperText> */}
        </FormControl>
        <FormControl w={"100%"}>
          <FormLabel>Password</FormLabel>
          <Input leftIcon={faLock} type='password' placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)}/>
        </FormControl>
        <Button w={"100%"} onClick={() => onSignUpEmailAndPassword()} isLoading={loading} loadingText="Inscription..." colorScheme="primary" rounded={15}>Sign Up</Button>

        <HStack w={"100%"} mt={4}>
          <Text color={_theme.text}>Already have an account?</Text>
          <Button onClick={() => navigate("/login")} colorScheme="primary" variant="link">Login</Button>
        </HStack>
      </VStack>
      
    </VStack>
  )
}

export default RegisterScreen;