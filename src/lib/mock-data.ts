export const MOCK_DRIVERS = [
  {
    id: 'd1',
    name: 'Julian Sterling',
    location: '40.7128, -74.0060', // New York City
    vehicleType: 'Mercedes-Benz S-Class',
    availabilityStatus: 'available' as const,
  },
  {
    id: 'd2',
    name: 'Eleanor Vance',
    location: '40.7589, -73.9851', // Times Square
    vehicleType: 'Cadillac Escalade',
    availabilityStatus: 'available' as const,
  },
  {
    id: 'd3',
    name: 'Marcus Thorne',
    location: '40.6413, -73.7781', // JFK Airport
    vehicleType: 'BMW 7 Series',
    availabilityStatus: 'on-trip' as const,
  },
  {
    id: 'd4',
    name: 'Sophia Laurent',
    location: '40.7831, -73.9712', // Central Park West
    vehicleType: 'Lincoln Navigator',
    availabilityStatus: 'available' as const,
  },
  {
    id: 'd5',
    name: 'Arthur Blackwood',
    location: '40.7484, -73.9857', // Empire State
    vehicleType: 'Rolls-Royce Ghost',
    availabilityStatus: 'available' as const,
  },
];

export const MOCK_TRIPS = [
  {
    id: 't1',
    clientName: 'Alexander Hamilton',
    pickupLocation: 'Wall Street',
    dropoffLocation: 'JFK International Airport',
    requestedVehicleType: 'Luxury Sedan',
    priority: 'high' as const,
    scheduledTime: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
  },
  {
    id: 't2',
    clientName: 'Elizabeth Schuyler',
    pickupLocation: 'The Metropolitan Museum of Art',
    dropoffLocation: 'Gramercy Park',
    requestedVehicleType: 'Luxury SUV',
    priority: 'medium' as const,
    scheduledTime: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
  },
  {
    id: 't3',
    clientName: 'Aaron Burr',
    pickupLocation: 'Newark Liberty Airport',
    dropoffLocation: 'Hudson Yards',
    requestedVehicleType: 'Luxury Sedan',
    priority: 'low' as const,
    scheduledTime: new Date(Date.now() + 1000 * 60 * 90).toISOString(),
  },
];

export const FLEET_STATUS = [
  { id: 'v1', type: 'Sedan', model: 'Mercedes-Benz S580', status: 'active', battery: 85, location: { lat: 40.7128, lng: -74.0060 } },
  { id: 'v2', type: 'SUV', model: 'Range Rover Autobiography', status: 'maintenance', battery: 42, location: { lat: 40.7589, lng: -73.9851 } },
  { id: 'v3', type: 'Van', model: 'Mercedes-Benz Sprinter', status: 'active', battery: 92, location: { lat: 40.6413, lng: -73.7781 } },
  { id: 'v4', type: 'Sedan', model: 'BMW i7', status: 'active', battery: 100, location: { lat: 40.7831, lng: -73.9712 } },
];