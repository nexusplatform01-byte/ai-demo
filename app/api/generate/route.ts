import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { prompt, framework, files } = await req.json() as { prompt: string; framework: string; files: { name: string }[] };

    const systemPrompt = `You are an expert web developer and code generator. Generate clean, production-ready code based on the user's requirements.
    
Framework: ${framework || 'HTML/CSS/JavaScript'}

Current Files in Project:
${files?.map((f: { name: string }) => `- ${f.name}`).join('\n') || 'No files yet'}

Guidelines:
1. Generate complete, working code
2. Follow best practices and modern patterns
3. Include proper styling and responsive design
4. Add comments only for complex logic
5. Ensure code is production-ready
6. Use the specified framework's conventions

Return ONLY the code without explanations, unless specifically asked for explanations.`;

    const result = await streamText({
      model: openai('gpt-4-turbo'),
      system: systemPrompt,
      prompt,
      temperature: 0.7,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('Generation error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to generate code',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}
