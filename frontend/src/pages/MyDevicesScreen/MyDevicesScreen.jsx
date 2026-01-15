import { Button, ButtonGroup, Card, CardBody, CardFooter, CardHeader, Grid, GridItem, HStack, Heading, Text, VStack, Box, Spacer} from "@chakra-ui/react";
import React, { useEffect, useRef, useState } from "react";
import useUserStore from "../../store/userStore";
import useDeviceStore from "../../store/DeviceStore";
import BridgeCard from "../../components/BridgeCard";
import BridgeModal from "../../components/BridgeModal";
import { Marker, Popup } from "react-leaflet";
import { getAllBridges } from "../../apis/sensorSenseiAPI";
import Map from "../../components/Map/Map";
import MapModal from "../../components/Map/MapModal";

const MyDevicesScreen = () => {

  const user = useUserStore((state) => state.user);
  const bridges = useDeviceStore((state) => state.bridges);
  const setBridges = useDeviceStore((state) => state.setBridges);

  const mapRef = useRef()

  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [myBridges, setMyBridges] = useState([]);
  const [mySensors, setMySensors] = useState([]);
  const [isModalBridgeOpen, setIsModalBridgeOpen] = useState(false);

  const setSelectedBridge = useDeviceStore((state) => state.setSelectedBridge);

  const [selectedBridge, setSelectedBridgeLocal] = useState(null);

  useEffect(() => {
    setMyBridges(bridges.filter((bridge) => bridge.userId === user.id));
  }, [bridges]);

  useEffect(() => {
    if(bridges.length === 0) {
      ( async () => {
        setBridges(await getAllBridges())
      })();
    }
  }, []);

  const openBridgeModal = (bridge) => {
    setSelectedBridge(bridge);
    setIsModalBridgeOpen(true);
  }

  return (
    <VStack w={"100%"} align={"flex-start"} overflowY={"scroll"} p={5}>
      <HStack w={"100%"}>
      <Box w={"100%"} h={"50vh"} bg={"blue"} justifyContent={"center"}>
        <Map mapRef={mapRef} center={[46.65634653462325, 2.371376306111269]} zoom={6}>
          {myBridges.map((marker, index) => (
            <Marker 
              key={index} 
              position={[marker.latitude, marker.longitude]}
              eventHandlers={{
                click: (e) => {
                  setSelectedBridge(marker)
                  setIsMapModalOpen(true)
                  console.log(marker)
                },
              }}  
            >    
              <Popup>
                <Text>{marker.functionalName}</Text>
              </Popup>
            </Marker>
          ))}
        </Map>

      </Box>
      </HStack>
      <Spacer />
      <VStack w={"100%"}>
      <Heading  as="h2" alignSelf={"flex-start"}>Vos Bridges</Heading>
      <Button colorScheme="primary" variant="solid" alignSelf={"flex-end"} onClick={() => openBridgeModal(null)}>+ Ajouter un bridge</Button>
      {myBridges.length > 0 ? 
        <HStack w={"100%"} flexWrap={"wrap"} justifyContent={"space-between"} gap={5}>
          {myBridges.map((bridge) => (
              <BridgeCard key={bridge.id} bridge={bridge} onEdit={openBridgeModal} mapRef={mapRef}/>
          ))}
          
        </HStack> :
        <p>Aucun bridge</p>
      }
      </VStack>
      
      <MapModal isOpen={isMapModalOpen} onClose={() => {setIsMapModalOpen(false); setSelectedBridgeLocal(null)}} />  
      <BridgeModal isOpen={isModalBridgeOpen} onClose={() => setIsModalBridgeOpen(false)} bridge={selectedBridge}/>

    </VStack>
  )
};

export default MyDevicesScreen;