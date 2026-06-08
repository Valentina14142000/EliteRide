'use server';
/**
 * @fileOverview This file provides an AI-generated concise summary of an upcoming trip for a chauffeur,
 * including passenger names, key preferences, and any special instructions.
 *
 * - chauffeurTripBriefingSummary - A function that generates the trip briefing summary.
 * - ChauffeurTripBriefingSummaryInput - The input type for the chauffeurTripBriefingSummary function.
 * - ChauffeurTripBriefingSummaryOutput - The return type for the chauffeurTripBriefingSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChauffeurTripBriefingSummaryInputSchema = z.object({
  tripId: z.string().describe('Unique identifier for the trip.'),
  passengerName: z.string().describe('The name of the primary passenger.'),
  passengerCount: z.number().optional().describe('The number of passengers.'),
  pickupLocation: z.string().describe('The pick-up address or location.'),
  dropoffLocation: z.string().describe('The drop-off address or location.'),
  pickupTime: z.string().describe('The scheduled pick-up date and time.'),
  flightNumber: z.string().optional().describe('Flight number if it is an airport transfer.'),
  passengerPreferences:
    z.string().optional().describe('Any specific preferences the passenger has, e.g., preferred music, temperature, quiet ride.'),
  specialInstructions:
    z.string().optional().describe('Any special instructions for the chauffeur, e.g., assist with luggage, meet at a specific gate.'),
  vehicleType: z.string().optional().describe('The type of vehicle requested for the trip.'),
});
export type ChauffeurTripBriefingSummaryInput = z.infer<
  typeof ChauffeurTripBriefingSummaryInputSchema
>;

const ChauffeurTripBriefingSummaryOutputSchema = z.object({
  briefingSummary:
    z.string().describe('A concise AI-generated summary of the upcoming trip for the chauffeur.'),
});
export type ChauffeurTripBriefingSummaryOutput = z.infer<
  typeof ChauffeurTripBriefingSummaryOutputSchema
>;

export async function chauffeurTripBriefingSummary(
  input: ChauffeurTripBriefingSummaryInput
): Promise<ChauffeurTripBriefingSummaryOutput> {
  return chauffeurTripBriefingSummaryFlow(input);
}

const chauffeurTripBriefingSummaryPrompt = ai.definePrompt({
  name: 'chauffeurTripBriefingSummaryPrompt',
  input: {schema: ChauffeurTripBriefingSummaryInputSchema},
  output: {schema: ChauffeurTripBriefingSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with generating a concise trip briefing for a chauffeur. Your goal is to provide all essential information needed for the chauffeur to prepare and offer personalized service.
Summarize the following trip details into a brief paragraph, highlighting:
- Passenger name(s) and count
- Pickup and dropoff locations
- Pickup time (and flight number if applicable)
- Key passenger preferences
- Any special instructions

Here are the trip details:
Trip ID: {{{tripId}}}
Passenger Name: {{{passengerName}}}
{{#if passengerCount}}Passenger Count: {{{passengerCount}}}
{{/if}}Pickup Location: {{{pickupLocation}}}
Dropoff Location: {{{dropoffLocation}}}
Pickup Time: {{{pickupTime}}}
{{#if flightNumber}}Flight Number: {{{flightNumber}}}
{{/if}}{{#if passengerPreferences}}Passenger Preferences: {{{passengerPreferences}}}
{{/if}}{{#if specialInstructions}}Special Instructions: {{{specialInstructions}}}
{{/if}}{{#if vehicleType}}Vehicle Type: {{{vehicleType}}}
{{/if}}

Generate the briefing summary:`,
});

const chauffeurTripBriefingSummaryFlow = ai.defineFlow(
  {
    name: 'chauffeurTripBriefingSummaryFlow',
    inputSchema: ChauffeurTripBriefingSummaryInputSchema,
    outputSchema: ChauffeurTripBriefingSummaryOutputSchema,
  },
  async input => {
    const {output} = await chauffeurTripBriefingSummaryPrompt(input);
    return output!;
  }
);
