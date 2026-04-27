import { lazy, Suspense } from 'react';

const Globe = lazy(() => import('react-globe.gl'));

const ARCS = [
  { startLat: 40.7, startLng: -74.0, endLat: 51.5, endLng: -0.12, color: 'rgba(100,200,255,0.8)' },
  { startLat: 51.5074, startLng: -0.1278, endLat: 25.2048, endLng: 55.2708, color: 'rgba(0,255,180,0.8)' },
  { startLat: 25.2048, startLng: 55.2708, endLat: 35.6895, endLng: 139.6917, color: 'rgba(255,200,0,0.8)' },
  { startLat: 35.6895, startLng: 139.6917, endLat: -33.8688, endLng: 151.2093, color: 'rgba(255,100,100,0.8)' },
  { startLat: -33.8688, startLng: 151.2093, endLat: -23.5505, endLng: -46.6333, color: 'rgba(200,0,255,0.8)' },
  { startLat: -23.5505, startLng: -46.6333, endLat: 40.7128, endLng: -74.0060, color: 'rgba(100,200,255,0.8)' }
];

const EARTH_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg';

export default function GlobeWrapper() {
  return (
    <Suspense fallback={
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        Loading 3D Globe...
      </div>
    }>
      <Globe
        globeImageUrl={EARTH_TEXTURE}
        arcsData={ARCS}
        arcColor={d => d.color}
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={2000}
        arcStroke={0.5}
      />
    </Suspense>
  );
}