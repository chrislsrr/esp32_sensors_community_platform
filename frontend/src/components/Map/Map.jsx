import React, {useState, useEffect, useMemo} from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import useSystemCtx from "../../contexts/System";
import MarkerClusterGroup from "react-leaflet-cluster";
import MapFilter from "./MapFilter";
import { Box } from "@chakra-ui/react";
const Map = (props) => {
  const [ctx] = useSystemCtx();
  const {theme, ThemeColor} = ctx;
  const { center, zoom, forceupdate, children, mapRef } = props
  const [userCoords, setUserCoords] = useState(null);



  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log(position.coords);
          setUserCoords(position.coords);
        },
        (error) => {
          console.error(error);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }, []);

  const mapConfig = useMemo(() => {
    return {
      attribution: theme === "light" ? 
        '&copy; <a href="&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' : 
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      url: theme === "light" ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" :
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    };
  }, [theme]);

  const createCustomClusterIcon = (cluster) => {
    return L.divIcon({
      html: `<div><span>${cluster.getChildCount()}</span></div>`,
      className: 'marker-cluster',
      iconSize: L.point(40, 40, true),
    });
  };

  return (
    <>
      <Box position={"relative"}>
        {/* <MapFilter /> */}
      </Box>
      <MapContainer ref={mapRef} center={userCoords ? [userCoords.latitude, userCoords.longitude] : center} zoom={zoom} scrollWheelZoom={true}>
        <TileLayer
          attribution={mapConfig.attribution}
          url={mapConfig.url}
        />
        <MarkerClusterGroup
          chunkedLoading
          // iconCreateFunction={createCustomClusterIcon}
        >
          {children}
        </MarkerClusterGroup>
      </MapContainer>
    </>
  );
  

}

export default Map;