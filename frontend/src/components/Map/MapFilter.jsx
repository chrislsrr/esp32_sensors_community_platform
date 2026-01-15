import React, {useState, useEffect} from "react";

import { Button, HStack } from "@chakra-ui/react";

const MapFilter = () => {
  const [filter, setFilter] = useState();

  useEffect(() => {
    setFilter("pressure");
  }, []);

  return (
    <HStack p={0} justifyContent={"center"}>
      <div style={{display: "flex", flexDirection: "row", gap: 20, backgroundColor: "#b0b0b0", padding: 10, borderRadius: 10, position: "absolute", zIndex: 100, top: 10}}>
        <Button colorScheme={filter === "pressure" ? "primary" : "secondary"} onClick={() => setFilter("pressure")}>Pression</Button>
        <Button colorScheme={filter === "temperature" ? "primary" : "secondary"} onClick={() => setFilter("temperature")}>Température</Button>
        <Button colorScheme={filter === "altitude" ? "primary" : "secondary"} onClick={() => setFilter("altitude")}>Altitude</Button>
      </div>

    </HStack>
    
  );
};

export default MapFilter;