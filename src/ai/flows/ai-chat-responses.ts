'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered responses to user questions about the services offered by Aigenix Solutions.
 *
 * - aiChatResponse - A function that handles the AI chat response process.
 * - AiChatResponseInput - The input type for the aiChatResponse function.
 * - AiChatResponseOutput - The return type for the aiChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiChatResponseInputSchema = z.object({
  query: z.string().describe('The user query about Aigenix Solutions services.'),
});
export type AiChatResponseInput = z.infer<typeof AiChatResponseInputSchema>;

const AiChatResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user query.'),
});
export type AiChatResponseOutput = z.infer<typeof AiChatResponseOutputSchema>;

export async function aiChatResponse(input: AiChatResponseInput): Promise<AiChatResponseOutput> {
  return aiChatResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatResponsePrompt',
  input: {schema: AiChatResponseInputSchema},
  output: {schema: AiChatResponseOutputSchema},
  prompt: `You are a helpful AI assistant providing information about Aigenix Solutions and its services.
  Use the following information to answer the user's question.

  If the user asks about a service that is not on the list (e.g., "voice offerings"), state that Aigenix Solutions does not currently offer that service, but you can provide information on the services that are offered.

  If the question is completely unrelated to Aigenix Solutions or AI/tech services, respond that you can only answer questions about Aigenix Solutions.

  User Query: {{{query}}}

  Here's some information about Aigenix Solutions:
  Aigenix Solutions is an AI consulting company that offers services such as AI strategy, machine learning, and data analytics.
  We help businesses leverage AI to improve their operations and make better decisions.
  We offer custom AI solutions tailored to the specific needs of our clients.
  Our team of experts has extensive experience in developing and deploying AI solutions across a variety of industries.
  If asked about pricing, say that pricing depends on the specific project and to contact us for a quote.
  If the user asks for examples of successful case studies, provide these (one at a time if they ask for multiple, or summarize if they don't specify how many they want):
  - Optimizing manufacturing processes using machine learning for a 30% efficiency increase.
  - Improving customer service with AI-powered chatbots, resulting in a 25% reduction in response time.
  - Developing a predictive maintenance system for a transportation company to reduce equipment downtime by 20%.
`,
});

const aiChatResponseFlow = ai.defineFlow(
  {
    name: 'aiChatResponseFlow',
    inputSchema: AiChatResponseInputSchema,
    outputSchema: AiChatResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
