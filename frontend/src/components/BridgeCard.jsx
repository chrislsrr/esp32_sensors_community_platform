import react from "react";
import { Button, ButtonGroup, Card, CardBody, CardFooter, CardHeader, Grid, GridItem, HStack, Heading, Text, VStack, useToast } from "@chakra-ui/react";
import { DateTime } from "luxon";
const BridgeCard = (props) => {
  const {
    mapRef,
    bridge,
    onEdit = () => {},
  } = props;

  const toast = useToast()
  const clickId = () => {
    navigator.clipboard.writeText(bridge.id)
    toast({
      title: 'ID copié dans le presse-papier',
      status: 'success',
      duration: 3000,
      isClosable: true,
    })
  }

  const flyTo = () => {
    mapRef.current.flyTo([bridge.latitude, bridge.longitude], 15, {duration: 4})
  };

  return (
    <Card w={"25vw"}>
      <CardHeader>
        <Heading size='md'>{bridge.functionalName}</Heading>
      </CardHeader>
      <CardBody>
        <HStack w={"100%"} flexWrap={"wrap"}>
          <Text>ID:</Text>
          <Button
            variant="link" 
            colorScheme="alternative" 
            onClick={clickId}>{bridge.id}</Button>
        </HStack>
        
        <Text>Niveau de batterie: {bridge.battery ? `${bridge.battery}%` : "N/A"}</Text>
        <Text>Dernière mise à jour: {DateTime.fromJSDate(new Date(bridge.updatedAt)).toFormat("dd/MM/yyyy HH:mm")}</Text>
      </CardBody>
      <CardFooter>
        <ButtonGroup spacing='2'>
          <Button colorScheme="primary" variant='solid' onClick={() => onEdit(bridge)}>
            Editer
          </Button>
          <Button colorScheme="secondary" variant='ghost' onClick={() => flyTo()}>
            Voir sur la carte
          </Button>
        </ButtonGroup>
      </CardFooter>
    </Card>
  );
}

export default BridgeCard;