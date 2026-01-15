import { Modal, ModalBody, ModalCloseButton, ModalFooter, ModalHeader, ModalOverlay, Text, Button, ModalContent, HStack, Box } from "@chakra-ui/react";
import React, { useEffect, useMemo, useState } from "react";
import useDeviceStore from "../../store/DeviceStore";
import { getSensorData } from "../../apis/sensorSenseiAPI/Sensors";


// Import our demo components
import Chart from '../charts/LineCharts';


const MapModal = (props) => {
  const {
    isOpen,
    onClose,
    data,
  } = props;

  const selectedBridge = useDeviceStore((state) => state.selectedBridge);
  const selectedBridgeData = useDeviceStore((state) => state.selectedBridgeData);
  const setSelectedBridgeData = useDeviceStore((state) => state.setSelectedBridgeData);


  const [selectedFilters, setSelectedFilters] = useState(["Temperature"]);
  const filteredData = useMemo(() => {
    return selectedBridgeData.filter((item) => selectedFilters.includes(item.name));
  }, [selectedBridgeData, selectedFilters]);

  const ToggleFilter = (filter) => {
    if (selectedFilters.includes(filter)) {
      setSelectedFilters(selectedFilters.filter((f) => f !== filter));
    } else {
      setSelectedFilters([...selectedFilters, filter]);
    }
  }
  useEffect(() => {
    setSelectedBridgeData([]);
    selectedBridge &&(async () => {
      let pression = await getSensorData(selectedBridge.id, 0)
      let temperature = await getSensorData(selectedBridge.id, 1)
      let altitude = await getSensorData(selectedBridge.id, 2)
      pression = {
        name: "Pression",
        data: pression.map(e => [e.createdAt, e.value]),
      }

      temperature = {
        name: "Temperature",
        data: temperature.map(e => [e.createdAt, e.value]),
      }

      altitude = {
        name: "Altitude",
        data: altitude.map(e => [e.createdAt, e.value]),
      }

      setSelectedBridgeData([pression, temperature, altitude])
    })();
  }, [selectedBridge]);

  useEffect(() => {
    setSelectedFilters(["Temperature"]);
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size={"4xl"}>
      <ModalOverlay />
      <ModalContent w={"90%"} h={"80%"}>
        <ModalHeader>
          
          <HStack display={"flex"} justifyContent={"space-between"} alignItems={"center"}>
            <Text>{selectedBridge?.functionalName ?? "N/A"}</Text>
            
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
        <Text>ID: {selectedBridge?.id}</Text>

          <Box display={"flex"} justifyContent={"flex-end"} gap={5}>
              <Button colorScheme={selectedFilters.includes("Pression") ? "primary" : "secondary"} onClick={() => ToggleFilter("Pression")}>Pression</Button>
              <Button colorScheme={selectedFilters.includes("Temperature") ? "primary" : "secondary"} onClick={() => ToggleFilter("Temperature")}>Temperature</Button>
              <Button colorScheme={selectedFilters.includes("Altitude") ? "primary" : "secondary"} onClick={() => ToggleFilter("Altitude")}>Altitude</Button>
            </Box>
          <Chart series={filteredData}/>
        </ModalBody>
        <ModalFooter>
          <Button onClick={onClose}>CLOSE</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default MapModal;