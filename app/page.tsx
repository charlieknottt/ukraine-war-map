'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { conflictData } from '@/lib/data'
import { Location } from '@/types'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import PhotoModal from './components/PhotoModal'

// Dynamically import the map component to avoid SSR issues with Leaflet
const WarMap = dynamic(() => import('./components/WarMap'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-gray-100">
      <div className="text-lg text-gray-600">Loading map...</div>
    </div>
  ),
})

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [showModal, setShowModal] = useState(false)

  const handleLocationSelect = (location: Location) => {
    setSelectedLocation(location)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  return (
    <div className="h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex relative">
        <div className="flex-1 h-full">
          <WarMap
            data={conflictData}
            selectedLocation={selectedLocation}
            onLocationSelect={handleLocationSelect}
          />
        </div>
        
        <Sidebar selectedLocation={selectedLocation} />
      </main>

      <PhotoModal
        location={selectedLocation}
        isOpen={showModal}
        onClose={handleCloseModal}
      />
    </div>
  )
}