'use client'

import { useState } from 'react'
import { MapLayerVisibility, LocationType } from '@/types'
import Button from './ui/Button'

export default function Header() {
  const [layerVisibility, setLayerVisibility] = useState<MapLayerVisibility>({
    russian: true,
    ukrainian: true,
    contested: true,
  })

  const toggleLayer = (type: LocationType) => {
    setLayerVisibility(prev => ({
      ...prev,
      [type]: !prev[type]
    }))
    
    // Dispatch custom event for map component to listen to
    window.dispatchEvent(new CustomEvent('toggleLayer', { 
      detail: { type, visible: !layerVisibility[type] }
    }))
  }

  const getButtonClass = (type: LocationType, isActive: boolean) => {
    const baseClasses = "px-4 py-2 rounded font-medium transition-all duration-300 border-2"
    const typeClasses = {
      russian: "bg-russian hover:bg-red-600 text-white border-transparent hover:border-white",
      ukrainian: "bg-ukrainian hover:bg-blue-600 text-white border-transparent hover:border-white",
      contested: "bg-contested hover:bg-yellow-600 text-white border-transparent hover:border-white"
    }
    
    return `${baseClasses} ${typeClasses[type]} ${isActive ? 'border-white' : ''}`
  }

  return (
    <header className="bg-header-bg text-white p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-semibold">Ukraine Conflict Map</h1>
        
        <div className="w-full md:w-auto order-2 md:order-1">
          <div className="bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 rounded text-center animate-pulse">
            <span className="font-bold mr-2">BREAKING:</span>
            <span className="font-medium">Ukrainian forces advance in Zaporizhzhia sector - Russian positions under pressure near Tokmak</span>
          </div>
        </div>
        
        <div className="flex gap-2 flex-wrap md:order-2">
          <Button
            onClick={() => toggleLayer('russian')}
            className={getButtonClass('russian', layerVisibility.russian)}
          >
            Russian Positions
          </Button>
          <Button
            onClick={() => toggleLayer('ukrainian')}
            className={getButtonClass('ukrainian', layerVisibility.ukrainian)}
          >
            Ukrainian Positions
          </Button>
          <Button
            onClick={() => toggleLayer('contested')}
            className={getButtonClass('contested', layerVisibility.contested)}
          >
            Contested Areas
          </Button>
        </div>
      </div>
    </header>
  )
}