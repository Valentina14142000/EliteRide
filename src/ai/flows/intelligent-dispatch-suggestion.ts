'use server';
/**
 * @fileOverview An intelligent dispatch AI agent for EliteRide.
 *
 * - intelligentDispatchSuggestion - A function that handles the dispatch suggestion process.
 * - IntelligentDispatchSuggestionInput - The input type for the intelligentDispatchSuggestion function.
 * - IntelligentDispatchSuggestionOutput - The return type for the intelligentDispatchSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DriverSchema = z.object({
  id: z.string().describe('Unique identifier for the driver.'),
  name: z.string().describe('Name of the driver.'),
  location: z.string().describe('Current location of the driver (e.g., address or "latitude,longitude").'),
  vehicleType: z.string().describe('Type of vehicle the driver operates (e.g., "Sedan", "SUV", "Luxury Van").'),
  availabilityStatus: z.enum(['available', 'on-trip', 'off-duty']).describe('Current availability status of the driver.').default('available'),
});

const TripSchema = z.object({
  id: z.string().describe('Unique identifier for the trip.'),
  clientName: z.string().describe('Name of the client.'),
  pickupLocation: z.string().describe('Pickup location for the trip (e.g., address or "latitude,longitude").'),
  dropoffLocation: z.string().describe('Dropoff location for the trip (e.g., address or "latitude,longitude").'),
  requestedVehicleType: z.string().describe('Type of vehicle requested by the client.'),
  priority: z.enum(['high', 'medium', 'low']).describe('Priority level of the trip. High priority trips should be handled first.'),
  scheduledTime: z.string().datetime().describe('Scheduled pickup time for the trip in ISO 8601 format.'),
});

const IntelligentDispatchSuggestionInputSchema = z.object({
  drivers: z.array(DriverSchema).describe('List of available drivers with their details.'),
  trips: z.array(TripSchema).describe('List of pending trips needing assignment.'),
  trafficConditions: z.string().describe('Summary of current real-time traffic conditions relevant to the trip areas.').optional(),
});
export type IntelligentDispatchSuggestionInput = z.infer<typeof IntelligentDispatchSuggestionInputSchema>;

const DispatchSuggestionSchema = z.object({
  tripId: z.string().describe('The ID of the trip being assigned.'),
  driverId: z.string().describe('The ID of the driver assigned to the trip.'),
  assignedVehicleType: z.string().describe('The type of vehicle assigned to this trip.'),
  estimatedRouteDescription: z.string().describe('A description of the optimal route, including key roads or considerations (e.g., "Fastest route via I-5, avoiding downtown congestion.").'),
  estimatedTravelTimeMinutes: z.number().describe('Estimated travel time for the assigned route in minutes.'),
  justification: z.string().describe('A brief explanation for why this specific driver and route were chosen for the trip, considering efficiency, priority, and vehicle type.'),
});

const IntelligentDispatchSuggestionOutputSchema = z.object({
  suggestions: z.array(DispatchSuggestionSchema).describe('An array of dispatch suggestions, each pairing a trip with an optimal driver and route.'),
  unassignedTrips: z.array(z.string()).describe('List of trip IDs that could not be assigned.'),
});
export type IntelligentDispatchSuggestionOutput = z.infer<typeof IntelligentDispatchSuggestionOutputSchema>;

export async function intelligentDispatchSuggestion(input: IntelligentDispatchSuggestionInput): Promise<IntelligentDispatchSuggestionOutput> {
  return intelligentDispatchSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentDispatchSuggestionPrompt',
  input: { schema: IntelligentDispatchSuggestionInputSchema },
  output: { schema: IntelligentDispatchSuggestionOutputSchema },
  prompt: `You are an intelligent dispatch system for EliteRide, a premium chauffeur and event transportation marketplace.
Your goal is to suggest the most efficient chauffeur-to-client pairings and optimal routes for pending trips.

Consider the following factors in your decision-making:
-   **Trip Priority**: High priority trips must be assigned first.
-   **Driver Availability**: Only assign trips to drivers with 'available' status.
-   **Vehicle Type Match**: Ensure the driver's vehicle type matches or exceeds the client's requested vehicle type.
-   **Real-time Traffic**: Account for current traffic conditions to suggest the fastest routes.
-   **Proximity**: Prefer drivers closer to the pickup location to minimize deadheading.
-   **Scheduled Time**: Ensure assignments respect scheduled pickup times.

Here are the current available drivers:
{{#each drivers}}
Driver ID: {{{id}}}
Name: {{{name}}}
Location: {{{location}}}
Vehicle Type: {{{vehicleType}}}
Availability: {{{availabilityStatus}}}
---
{{/each}}

Here are the pending trips that need assignment:
{{#each trips}}
Trip ID: {{{id}}}
Client: {{{clientName}}}
Pickup: {{{pickupLocation}}}
Dropoff: {{{dropoffLocation}}}
Requested Vehicle Type: {{{requestedVehicleType}}}
Priority: {{{priority}}}
Scheduled Time: {{{scheduledTime}}}
---
{{/each}}

Real-time traffic conditions: {{{trafficConditions}}}.

Output your suggestions as a list of pairings, including the chosen driver, estimated route, travel time, and a brief justification for each assignment. Also, list any trip IDs that could not be assigned with the current resources.
`,
});

const intelligentDispatchSuggestionFlow = ai.defineFlow(
  {
    name: 'intelligentDispatchSuggestionFlow',
    inputSchema: IntelligentDispatchSuggestionInputSchema,
    outputSchema: IntelligentDispatchSuggestionOutputSchema,
  },
  async (input) => {
    // Filter out unavailable drivers before sending to the LLM to simplify its task
    const availableDrivers = input.drivers.filter(d => d.availabilityStatus === 'available');
    const sortedTrips = input.trips.sort((a, b) => {
        // Prioritize 'high', then 'medium', then 'low'
        const priorityOrder: { [key: string]: number } = { 'high': 1, 'medium': 2, 'low': 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    const { output } = await prompt({ ...input, drivers: availableDrivers, trips: sortedTrips });

    if (!output) {
      throw new Error('Failed to get dispatch suggestions from the AI.');
    }
    return output;
  }
);
