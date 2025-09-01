import { LocationType } from '@/types'

export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export function getLocationTypeColor(type: LocationType): string {
  const colors = {
    russian: '#e74c3c',
    ukrainian: '#3498db',
    contested: '#f39c12'
  }
  return colors[type]
}

export function getLocationTypeLabel(type: LocationType): string {
  const labels = {
    russian: 'Russian Forces',
    ukrainian: 'Ukrainian Forces',
    contested: 'Contested Area'
  }
  return labels[type]
}

export function formatCasualties(casualties: string): string {
  return casualties || 'Data not available'
}

export function formatDate(dateString: string): string {
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  } catch {
    return dateString
  }
}

export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371 // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180)
  const dLng = (lng2 - lng1) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}