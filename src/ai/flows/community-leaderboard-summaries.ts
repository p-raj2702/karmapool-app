'use server';

/**
 * @fileOverview Generates AI summaries of notable community activities for the leaderboard feed.
 *
 * - generateCommunitySummary - A function that generates a summary of community leaderboard activity.
 * - CommunitySummaryInput - The input type for the generateCommunitySummary function.
 * - CommunitySummaryOutput - The return type for the generateCommunitySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CommunitySummaryInputSchema = z.object({
  communityId: z.string().describe('The ID of the community to summarize.'),
  topEarners: z.array(z.object({
    uid: z.string(),
    hoursEarned: z.number(),
    displayName: z.string(),
  })).describe('List of top earners in the community.'),
  newListings: z.array(z.object({
    listingId: z.string(),
    title: z.string(),
    ownerUid: z.string(),
    displayName: z.string(),
  })).describe('List of new listings in the community.'),
  notableEvents: z.array(z.string()).describe('List of notable events in the community.'),
});
export type CommunitySummaryInput = z.infer<typeof CommunitySummaryInputSchema>;

const CommunitySummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of notable community activities.'),
});
export type CommunitySummaryOutput = z.infer<typeof CommunitySummaryOutputSchema>;

export async function generateCommunitySummary(input: CommunitySummaryInput): Promise<CommunitySummaryOutput> {
  return communitySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'communitySummaryPrompt',
  input: {schema: CommunitySummaryInputSchema},
  output: {schema: CommunitySummaryOutputSchema},
  prompt: `You are an AI assistant that generates summaries for community leaderboards.

  Given the following information about the community, create a short and engaging summary highlighting top contributors, new listings, and notable events.

  Community ID: {{{communityId}}}

  Top Earners:
  {{#each topEarners}}
  - {{displayName}} ({{hoursEarned}} hours)
  {{/each}}

  New Listings:
  {{#each newListings}}
  - {{title}} by {{displayName}}
  {{/each}}

  Notable Events:
  {{#each notableEvents}}
  - {{{this}}}
  {{/each}}

  Summary:`,
});

const communitySummaryFlow = ai.defineFlow(
  {
    name: 'communitySummaryFlow',
    inputSchema: CommunitySummaryInputSchema,
    outputSchema: CommunitySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
