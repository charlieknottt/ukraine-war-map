import { NextRequest, NextResponse } from 'next/server'
import { conflictData } from '@/lib/data'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const location = conflictData.locations.find(loc => loc.id === id)
    
    if (!location) {
      return NextResponse.json(
        { success: false, error: 'Location not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: location
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch location' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await request.json()
    const locationIndex = conflictData.locations.findIndex(loc => loc.id === id)
    
    if (locationIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Location not found' },
        { status: 404 }
      )
    }
    
    // In a real application, you would update this in a database
    const updatedLocation = {
      ...conflictData.locations[locationIndex],
      ...body,
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    
    return NextResponse.json({
      success: true,
      message: 'Location updated successfully',
      data: updatedLocation
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update location' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const locationIndex = conflictData.locations.findIndex(loc => loc.id === id)
    
    if (locationIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Location not found' },
        { status: 404 }
      )
    }
    
    // In a real application, you would delete this from a database
    return NextResponse.json({
      success: true,
      message: 'Location deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete location' },
      { status: 500 }
    )
  }
}