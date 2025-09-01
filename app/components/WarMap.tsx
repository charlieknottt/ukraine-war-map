'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, Polygon, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapProps, Location, LocationType, MapLayerVisibility, BattleLine } from '@/types'

// Fix for default markers in production
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface MapLayerControllerProps {
  layerVisibility: MapLayerVisibility
  onLayerToggle: (type: LocationType, visible: boolean) => void
}

function MapLayerController({ layerVisibility, onLayerToggle }: MapLayerControllerProps) {
  const map = useMap()

  useEffect(() => {
    const handleToggleLayer = (event: CustomEvent) => {
      const { type, visible } = event.detail
      onLayerToggle(type, visible)
    }

    window.addEventListener('toggleLayer' as any, handleToggleLayer)
    return () => window.removeEventListener('toggleLayer' as any, handleToggleLayer)
  }, [onLayerToggle])

  return null
}

export default function WarMap({ data, onLocationSelect }: MapProps) {
  const mapRef = useRef<L.Map>(null)
  const [layerVisibility, setLayerVisibility] = useState<MapLayerVisibility>({
    russian: true,
    ukrainian: true,
    contested: true,
  })

  const handleLayerToggle = (type: LocationType, visible: boolean) => {
    setLayerVisibility(prev => ({
      ...prev,
      [type]: visible
    }))
  }

  const getMarkerColor = (type: LocationType) => {
    const colors = {
      russian: '#e74c3c',
      ukrainian: '#3498db',
      contested: '#f39c12'
    }
    return colors[type]
  }

  const shouldShowMarker = (location: Location) => {
    return layerVisibility[location.type]
  }

  const getArrowRotation = (from: [number, number], to: [number, number]) => {
    const dx = to[1] - from[1]
    const dy = to[0] - from[0]
    return Math.atan2(dx, dy) * 180 / Math.PI
  }

  const getMovementWeight = (strength: string) => {
    switch (strength) {
      case 'high': return 4
      case 'medium': return 3
      case 'low': return 2
      default: return 2
    }
  }

  return (
    <div className="h-full w-full">
      <MapContainer
        center={[48.5, 35.0]}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        maxBounds={[[43.0, 20.0], [53.0, 45.0]]}
        ref={mapRef}
      >
        {/* Google Maps base layer */}
        <TileLayer
          attribution='© Google'
          url="https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}"
          maxZoom={18}
          minZoom={5}
        />

        <MapLayerController 
          layerVisibility={layerVisibility} 
          onLayerToggle={handleLayerToggle} 
        />


        {/* International Border */}
        {data.battleLines.map((line) => {
          const getBorderStyle = (line: BattleLine) => {            
            if (line.type === 'border') {
              return {
                color: '#333333',
                weight: 2,
                opacity: 0.8,
                dashArray: '8, 8',
                lineCap: 'round',
                lineJoin: 'round'
              }
            }
            return { color: '#333333', weight: 2, opacity: 0.8 }
          }

          return (
            <Polyline
              key={line.id}
              positions={line.coordinates}
              pathOptions={getBorderStyle(line)}
            >
              <Popup>
                <div>
                  <h4 className="font-semibold">{line.name}</h4>
                  <p>International border between Ukraine and Russia</p>
                  <p>Updated: {line.lastUpdated}</p>
                </div>
              </Popup>
            </Polyline>
          )
        })}

        {/* Movement arrows */}
        {data.movements.map((movement, index) => {
          const color = getMarkerColor(movement.type)
          return (
            <Polyline
              key={`movement-${index}`}
              positions={[movement.from, movement.to]}
              pathOptions={{
                color,
                weight: getMovementWeight(movement.strength),
                opacity: 0.8,
                dashArray: movement.type === 'contested' ? '10, 5' : undefined,
              }}
            >
              <Popup>
                {movement.description} ({movement.strength} intensity)
              </Popup>
            </Polyline>
          )
        })}

        {/* Location markers */}
        {data.locations
          .filter(shouldShowMarker)
          .map((location) => (
            <CircleMarker
              key={location.id}
              center={[location.lat, location.lng]}
              pathOptions={{
                color: getMarkerColor(location.type),
                fillColor: getMarkerColor(location.type),
                fillOpacity: 0.7,
                weight: 2,
              }}
              radius={8}
              eventHandlers={{
                click: () => onLocationSelect(location),
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h4 className="font-semibold mb-2">{location.name}</h4>
                  <p><strong>Status:</strong> {location.status}</p>
                  <p><strong>Description:</strong> {location.description}</p>
                  <p><strong>Last Updated:</strong> {location.lastUpdated}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
      </MapContainer>
    </div>
  )
}