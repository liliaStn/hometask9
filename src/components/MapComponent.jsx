
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import markerIconPng from "leaflet/dist/images/marker-icon.png"
import {Icon} from 'leaflet'
import 'leaflet/dist/leaflet.css';





export const MapComponent = ({ lon, lat }) => {
      
    const position = ([lat, lon]);
    console.log(position);
    
    
    return (
        <div className='map'>
          <MapContainer center={position} zoom={5} scrollWheelZoom={false}>
         <TileLayer
             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
        <Marker position={position} icon={new Icon({iconUrl: markerIconPng, iconSize: [25, 41], iconAnchor: [12, 41]})}> 
            <Popup>
               You are here.
            </Popup>
        </Marker>
      
        </MapContainer>
          
        </div>
       

    )
}

