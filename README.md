# Ukraine War Map - Interactive Conflict Tracker

LIVE DEMO: https://ukraine-war-map.vercel.app/

A modern, scalable Next.js application for tracking and visualizing the conflict in Ukraine with interactive maps, real-time data, and detailed location information.

## Features

-  **Interactive Map**: High-resolution satellite imagery with Leaflet.js
-  **Location Tracking**: 20+ conflict zones with detailed information
-  **Control Visualization**: Clear territorial control indicators
-  **Responsive Design**: Works on desktop, tablet, and mobile
-  **Real-time Updates**: Dynamic data updates and filtering
-  **Modern UI**: Built with Tailwind CSS and Next.js 14
-  **TypeScript**: Full type safety and better development experience
-  **Statistics**: Quick stats and data analytics
-  **Photo Gallery**: Location images and detailed modals
-  **Movement Tracking**: Military movement arrows and indicators

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet.js with React-Leaflet
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component

## Project Structure

```
ukraine-war-map/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── locations/     # Location CRUD endpoints
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── Header.tsx    # Header with controls
│   │   ├── Sidebar.tsx   # Info panel and legend
│   │   ├── WarMap.tsx    # Main map component
│   │   └── PhotoModal.tsx # Image modal
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── lib/                   # Utility functions
│   ├── data.ts           # Conflict data
│   └── utils.ts          # Helper functions
├── types/                 # TypeScript definitions
│   └── index.ts          # Type definitions
├── public/               # Static assets
│   └── images/           # Location images
└── package.json          # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ukraine-war-map
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## API Endpoints

### GET /api/locations
Get all conflict locations with optional filtering:
- `?type=russian` - Filter Russian-controlled locations
- `?type=ukrainian` - Filter Ukrainian-controlled locations
- `?type=contested` - Filter contested areas

### GET /api/locations/[id]
Get specific location by ID

### POST /api/locations
Create new location (requires authentication in production)

### PUT /api/locations/[id]
Update existing location (requires authentication in production)

### DELETE /api/locations/[id]
Delete location (requires authentication in production)

## Data Structure

### Location Object
```typescript
interface Location {
  id: number
  name: string
  lat: number
  lng: number
  type: 'russian' | 'ukrainian' | 'contested'
  status: string
  description: string
  lastUpdated: string
  image: string
  casualties: string
}
```

## Customization

### Adding New Locations

1. Add location data to `lib/data.ts`
2. Add corresponding image to `public/images/`
3. Update the data through the API or directly in the file

### Styling

The project uses Tailwind CSS with custom colors:
- `russian`: #e74c3c (red)
- `ukrainian`: #3498db (blue)
- `contested`: #f39c12 (orange)

Customize colors in `tailwind.config.ts`.

### Map Configuration

Map settings can be modified in `components/WarMap.tsx`:
- Center coordinates
- Zoom levels
- Tile layer providers
- Map bounds

## Future Enhancements

- [ ] Database integration (Prisma + PostgreSQL)
- [ ] User authentication and admin panel
- [ ] Real-time data feeds
- [ ] Export functionality (PDF, CSV)
- [ ] Search and filtering
- [ ] Historical data timeline
- [ ] Mobile app version
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

This application is for informational and educational purposes only. All data should be verified through official sources. The developers are not responsible for the accuracy of the information presented.

## Support

For issues, questions, or contributions, please open an issue on GitHub or contact the development team.

---

Built with ❤️ using Next.js and React
