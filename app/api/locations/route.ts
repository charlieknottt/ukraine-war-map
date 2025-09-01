import { NextRequest, NextResponse } from 'next/server'
import { conflictData } from '@/lib/data'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    
    let filteredData = conflictData
    
    if (type && ['russian', 'ukrainian', 'contested'].includes(type)) {
      filteredData = {
        ...conflictData,
        locations: conflictData.locations.filter(location => location.type === type)
      }
    }
    
    return NextResponse.json({
      success: true,
      data: filteredData,
      total: filteredData.locations.length
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch locations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // In a real application, you would save this to a database
    // For now, we'll just return the data that was sent
    const newLocation = {
      id: conflictData.locations.length + 1,
      ...body,
      lastUpdated: new Date().toISOString().split('T')[0]
    }
    
    return NextResponse.json({
      success: true,
      message: 'Location added successfully',
      data: newLocation
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to add location' },
      { status: 500 }
    )
  }
}