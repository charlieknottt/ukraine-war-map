'use client'

import { Location } from '@/types'

interface SidebarProps {
  selectedLocation: Location | null
}

export default function Sidebar({ selectedLocation }: SidebarProps) {
  const getControlText = (type: string) => {
    const texts = {
      russian: 'Russian Forces',
      ukrainian: 'Ukrainian Forces',
      contested: 'Contested Area'
    }
    return texts[type as keyof typeof texts] || 'Unknown'
  }

  return (
    <aside className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Legend */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-100">
            Legend
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-russian rounded"></div>
              <span className="text-gray-700">Russian Controlled</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-ukrainian rounded"></div>
              <span className="text-gray-700">Ukrainian Controlled</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-contested rounded"></div>
              <span className="text-gray-700">Contested Areas</span>
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-100">
            Location Info
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
            {selectedLocation ? (
              <div className="space-y-3">
                <div>
                  <span className="font-semibold text-gray-700">Location:</span>
                  <p className="text-gray-600 mt-1">{selectedLocation.name}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Status:</span>
                  <p className="text-gray-600 mt-1">{selectedLocation.status}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Control:</span>
                  <p className="text-gray-600 mt-1">{getControlText(selectedLocation.type)}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Description:</span>
                  <p className="text-gray-600 mt-1 leading-relaxed">{selectedLocation.description}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Last Updated:</span>
                  <p className="text-gray-600 mt-1">{selectedLocation.lastUpdated}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Casualties:</span>
                  <p className="text-gray-600 mt-1">{selectedLocation.casualties}</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">Click on a marker to see details</p>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b-2 border-gray-100">
            Quick Stats
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-red-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-red-800">Russian Controlled</div>
              <div className="text-2xl font-bold text-red-600">7 locations</div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-blue-800">Ukrainian Controlled</div>
              <div className="text-2xl font-bold text-blue-600">9 locations</div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <div className="text-sm font-medium text-yellow-800">Contested Areas</div>
              <div className="text-2xl font-bold text-yellow-600">4 locations</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}