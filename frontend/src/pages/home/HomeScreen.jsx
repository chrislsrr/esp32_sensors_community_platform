import React, { useEffect, useState } from "react";
import useSystemCtx from "../../contexts/System";
import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import { Marker, Popup } from "react-leaflet";

import Map from "../../components/Map/Map";
import { getAllBridges } from "../../apis/sensorSenseiAPI/";
import useDeviceStore from "../../store/DeviceStore";
import useUserStore from "../../store/userStore";
import MapModal from "../../components/Map/MapModal";

const HomeScreen = () => {
  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;
  const _theme = ThemeColor[theme];

  const bridges = useDeviceStore((state) => state.bridges);
  const setBridges = useDeviceStore((state) => state.setBridges);
  const setSelectedBridge = useDeviceStore((state) => state.setSelectedBridge);
  const user = useUserStore((state) => state.user);
  const token = useUserStore((state) => state.token);

  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  useEffect(() => {
    ( async () => {
      setBridges(await getAllBridges())
    })();
  }, []);

  return (
    <VStack w={"100%"} overflowY={"scroll"}>
        <Box w={"90%"} h={"80vh"} justifyContent={"center"}>
          <Map center={[46.65634653462325, 2.371376306111269]} zoom={6}>
            {bridges.map((marker, index) => (
              <Marker 
                key={index} 
                position={[marker.latitude, marker.longitude]}
                eventHandlers={{
                  click: (e) => {
                    setSelectedBridge(marker)
                    setIsMapModalOpen(true)
                  },
                }}  
              >    
                {/* <Popup>
                  <Text>{marker.functionalName}</Text>
                </Popup> */}
              </Marker>
            ))}
          </Map>
        </Box>
        <MapModal isOpen={isMapModalOpen} onClose={() => {setIsMapModalOpen(false); setSelectedBridge(null)}} />  

    </VStack>
  );
};

export default HomeScreen;