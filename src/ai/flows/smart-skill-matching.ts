'use server';

/**
 * @fileOverview An AI agent for smart skill matching between service requests and offerings.
 *
 * - smartSkillMatch - A function that suggests offerings based on skills overlap, ratings, and language.
 * - SmartSkillMatchInput - The input type for the smartSkillMatch function.
 * - SmartSkillMatchOutput - The return type for the smartSkillMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSkillMatchInputSchema = z.object({
  requestTitle: z.string().describe('The title of the service request.'),
  requestDescription: z.string().describe('The description of the service request.'),
  userSkills: z.array(z.string()).describe('The skills of the user making the request.'),
  userLanguages: z.array(z.string()).describe('The languages spoken by the user.'),
  offerings: z.array(
    z.object({
      title: z.string().describe('The title of the service offering.'),
      description: z.string().describe('The description of the service offering.'),
      ownerUid: z.string().describe('The UID of the offering owner.'),
      skills: z.array(z.string()).describe('The skills offered.'),
      rating: z.number().describe('The average rating of the offering owner.'),
    })
  ).describe('A list of available service offerings.'),
});
export type SmartSkillMatchInput = z.infer<typeof SmartSkillMatchInputSchema>;

const SmartSkillMatchOutputSchema = z.array(
  z.object({
    ownerUid: z.string().describe('The UID of the offering owner.'),
    matchReason: z.string().describe('The reason why this offering is a good match.'),
  })
).describe('A list of recommended offering owner UIDs with reasons for the match.');
export type SmartSkillMatchOutput = z.infer<typeof SmartSkillMatchOutputSchema>;

export async function smartSkillMatch(input: SmartSkillMatchInput): Promise<SmartSkillMatchOutput> {
  return smartSkillMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartSkillMatchPrompt',
  input: {schema: SmartSkillMatchInputSchema},
  output: {schema: SmartSkillMatchOutputSchema},
  prompt: `You are an AI assistant designed to recommend service offerings to users based on their requests.

Given the following service request and a list of available offerings, determine which offerings are the best matches for the request.
Consider skills overlap, user ratings, and language compatibility when making your recommendations.

Service Request:
Title: {{{requestTitle}}}
Description: {{{requestDescription}}}
User Skills: {{#if userSkills}}{{#each userSkills}}- {{{this}}}
{{/each}}{{else}}None{{/if}}
User Languages: {{#if userLanguages}}{{#each userLanguages}}- {{{this}}}
{{/each}}{{else}}None{{/if}}

Available Offerings:
{{#each offerings}}
Title: {{{title}}}
Description: {{{description}}}
Owner UID: {{{ownerUid}}}
Skills: {{#if skills}}{{#each skills}}- {{{this}}}
{{/each}}{{else}}None{{/if}}
Rating: {{{rating}}}
{{/each}}

For each offering that you recommend, explain why it is a good match for the service request.

Output your recommendations in JSON format:
{{outputFormat schema=SmartSkillMatchOutputSchema}}
`,
});

const smartSkillMatchFlow = ai.defineFlow(
  {
    name: 'smartSkillMatchFlow',
    inputSchema: SmartSkillMatchInputSchema,
    outputSchema: SmartSkillMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
