'use server';
/**
 * @fileOverview A Genkit flow for generating a detailed event transportation plan.
 *
 * - eventTransportationPlanGenerator - A function that handles the generation of the transportation plan.
 * - EventTransportationPlanInput - The input type for the eventTransportationPlanGenerator function.
 * - EventTransportationPlanOutput - The return type for the eventTransportationPlanGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EventTransportationPlanInputSchema = z.object({
  attendeeCount: z.number().describe('The total number of attendees for the event.'),
  eventDetails: z
    .string()
    .describe(
      'A detailed description of the event, including its type, purpose, and any special transportation requirements.'
    ),
  venueDetails:
    z.string().describe('Details about the event venues, such as the number of locations, their addresses, and distances between them.'),
  scheduleDetails:
    z.string().describe('The comprehensive schedule for the event, including specific pick-up and drop-off times, and event durations.'),
});
export type EventTransportationPlanInput = z.infer<typeof EventTransportationPlanInputSchema>;

const EventTransportationPlanOutputSchema = z.object({
  recommendedVehicleTypes:
    z.array(z.string()).describe('A list of recommended vehicle types suitable for the event (e.g., "sedan", "SUV", "limousine", "van", "bus").'),
  vehicleQuantities:
    z.record(z.string(), z.number()).describe('An object mapping each recommended vehicle type to the suggested quantity (e.g., { "sedan": 5, "van": 2 }).'),
  preliminarySchedule:
    z.string().describe('A detailed preliminary schedule for all transportation movements, including timings and routes.'),
  notes:
    z.string().describe('Any additional notes, considerations, or recommendations for the transportation plan.'),
});
export type EventTransportationPlanOutput = z.infer<typeof EventTransportationPlanOutputSchema>;

export async function eventTransportationPlanGenerator(input: EventTransportationPlanInput): Promise<EventTransportationPlanOutput> {
  return eventTransportationPlanGeneratorFlow(input);
}

const transportationPlanPrompt = ai.definePrompt({
  name: 'transportationPlanPrompt',
  input: { schema: EventTransportationPlanInputSchema },
  output: { schema: EventTransportationPlanOutputSchema },
  prompt: `You are an AI assistant specialized in event logistics and transportation planning for chauffeur services like EliteRide.
Your task is to generate a detailed transportation plan based on the provided event details.

Event Details:
  Attendee Count: {{{attendeeCount}}}
  Event Description: {{{eventDetails}}}
  Venue Information: {{{venueDetails}}}
  Schedule Information: {{{scheduleDetails}}}

Based on the above information, generate a comprehensive transportation plan. This plan should include:
1. Recommended vehicle types suitable for the event.
2. The suggested quantity for each vehicle type.
3. A detailed preliminary schedule for all transportation movements.
4. Any additional notes or important considerations for the event planner.

Ensure the output is in a structured JSON format as described by the output schema.`,
});

const eventTransportationPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'eventTransportationPlanGeneratorFlow',
    inputSchema: EventTransportationPlanInputSchema,
    outputSchema: EventTransportationPlanOutputSchema,
  },
  async (input) => {
    const { output } = await transportationPlanPrompt(input);
    return output!;
  }
);
