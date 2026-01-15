import React, { useState, useEffect } from "react";
import { 
  Modal, 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalFooter, 
  ModalBody, 
  ModalCloseButton, 
  Button, 
  FormControl,
  FormLabel,
  Input,
  HStack,
  Spacer,
  Text,
  FormErrorMessage,
  useToast,
} from "@chakra-ui/react";
import useDeviceStore from "../store/DeviceStore";
import useUserStore from "../store/userStore";
import { createBridge, updateBridge } from "../apis/sensorSenseiAPI";

const BridgeModal = (props) => {
  const {
    isOpen,
    onClose,
    bridge,
  } = props;

  const toast = useToast();
  const token = useUserStore((state) => state.token);

  const addBridgeState = useDeviceStore((state) => state.addBridge);
  const updateBridgeState = useDeviceStore((state) => state.updateBridge);

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");

  const [longitude, setLongitude] = useState(0);
  const [longitudeError, setLongitudeError] = useState("");

  const [latitude, setLatitude] = useState(0);
  const [latitudeError, setLatitudeError] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setName("");
    setNameError("");

    setLongitude(0);
    setLongitudeError("");

    setLatitude(0);
    setLatitudeError("");

    if (bridge) {
      setName(bridge.functionalName);
      setLongitude(bridge.longitude);
      setLatitude(bridge.latitude);
    }
  }, [isOpen, bridge]);

  const submit = () => {
    let isError = false;
    setNameError("");
    setLongitudeError("");
    setLatitudeError("");

    if (name === "") {setNameError("Ce champ est obligatoire"); isError = true;}
    if (isNaN(latitude)) {setLatitudeError("Ce doit être un nombre"); isError = true;}
    if (isNaN(longitude)) {setLongitudeError("Ce doit être un nombre1"); isError = true;}

    if (!isError) {
      setIsLoading(true);

      if (!bridge) {
        // Nouveau bridge
        createBridge(token, {
          functionalName: name,
          longitude: longitude,
          latitude: latitude,
        }).then((res) => {
          if (res && !res.statusCode) {
            addBridgeState(res);
            toast({
              title: 'Nouveau Bridge ajouté',
              status: 'success',
              duration: 3000,
              isClosable: true,
            })
            onClose();
          } else {
           if(res && res.statusCode === 400) {
              toast({
                title: 'Le Bridge existe déja avec ce nom',
                status: 'error',
                duration: 3000,
                isClosable: true,
              });
            }
            console.log(res)
          }
        });
      } else {
        // Modifier le bridge
        updateBridge(token, bridge.id, {
          functionalName: name,
          longitude: longitude,
          latitude: latitude,
        }).then((res) => {
          if (res) {
            updateBridgeState(res && !res.statusCode === 200);
            toast({
              title: 'Bridge mis à jour',
              status: 'success',
              duration: 3000,
              isClosable: true,
            })
            onClose();
          } else {
            // BUG API, on peut changer le nom avec un qui existe déjà
            console.log(res)
          }
        });
      }
      setIsLoading(false);
    }
  };


  return (
    <Modal isOpen={isOpen} onClose={onClose}>
    <ModalOverlay />
    <ModalContent>
      <ModalHeader>{bridge ? bridge.functionalName : "Ajouter un Bridge"}</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        {bridge && <>
          <Text>ID : {bridge.id}</Text>
          <Text>Niveau de batterie: {bridge.battery ? `${bridge.battery}%` : "N/A"}</Text>
          <Spacer h={5} />
          </>  
        }
        <FormControl isRequired isInvalid={nameError !== ""}>
          <FormLabel>Nom du bridge</FormLabel>
          <Input placeholder="Nom du bridge..." type='text' value={name} onChange={(e) => setName(e.target.value)} />
          <FormErrorMessage>{nameError}</FormErrorMessage>
        </FormControl>

        <Spacer h={5} />
        
        <HStack w="100%">
          
          <FormControl isRequired isInvalid={longitudeError !== ""}>
            <FormLabel>Longitude</FormLabel>
            <Input type='numeric' value={longitude} onChange={(e) => setLongitude(Number(e.target.value))} />
            <FormErrorMessage>{longitudeError}</FormErrorMessage>
          </FormControl>

          <FormControl isRequired isInvalid={latitudeError !== ""}>
            <FormLabel>Latitude</FormLabel>
            <Input type='numeric' value={latitude} onChange={(e) => setLatitude(Number(e.target.value))} />
            <FormErrorMessage>{latitudeError}</FormErrorMessage>
          </FormControl>

        </HStack>
      </ModalBody>
      <ModalFooter>
        <HStack w={"100%"} justifyContent={"flex-end"} spacing={5}>
          <Button colorScheme="primary" onClick={() => submit()} isLoading={isLoading}>Enregistrer</Button>
          <Button colorScheme='alternative' variant='ghost' onClick={onClose}>Fermer</Button>
        </HStack>
      </ModalFooter>
    </ModalContent>
  </Modal>
  )
};

export default BridgeModal;