'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Location } from '@/types'

interface PhotoModalProps {
  location: Location | null
  isOpen: boolean
  onClose: () => void
}

export default function PhotoModal({ location, isOpen, onClose }: PhotoModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen || !location) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">{location.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image */}
          <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={location.image}
              alt={`${location.name} - ${location.status}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
              priority
            />
          </div>

          {/* Location Details */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Status</h3>
              <p className="text-gray-600">{location.status}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{location.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Casualties</h3>
                <p className="text-gray-600">{location.casualties}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Last Updated</h3>
                <p className="text-gray-600">{location.lastUpdated}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Coordinates</h3>
              <p className="text-gray-600">{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>
            </div>

            {/* Control Status Badge */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Control Status</h3>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                location.type === 'ukrainian' 
                  ? 'bg-blue-100 text-blue-800' 
                  : location.type === 'russian'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {location.type === 'ukrainian' ? '🇺🇦 Ukrainian Forces' : 
                 location.type === 'russian' ? '🇷🇺 Russian Forces' : 
                 '⚔️ Contested Area'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}