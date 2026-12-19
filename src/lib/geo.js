// Location helpers. Exact coordinates never leave the device and are never shown;
// the UI only ever displays a rounded distance.

const R = 6371; // Earth radius, km
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

export function distanceKm(a, b) {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Point at `km` distance from `origin` in direction `bearing` (degrees).
export function offsetPoint(origin, km, bearing) {
  const d = km / R;
  const b = rad(bearing);
  const lat1 = rad(origin.lat);
  const lng1 = rad(origin.lng);
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(b));
  const lng2 =
    lng1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(lat1), Math.cos(d) - Math.sin(lat1) * Math.sin(lat2));
  return { lat: deg(lat2), lng: deg(lng2) };
}

// Blur a location by up to ~600 m in a random direction before it is stored with a post,
// so nobody can work out exactly where the host is.
export function fuzz(point, maxKm = 0.6) {
  return offsetPoint(point, 0.2 + Math.random() * (maxKm - 0.2), Math.random() * 360);
}

export function formatDistance(km) {
  if (km < 1) return 'Under 1 km away';
  if (km < 10) return `About ${Math.round(km)} km away`;
  return `About ${Math.round(km / 5) * 5} km away`;
}

export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Location is not supported on this device.'));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  });
}
