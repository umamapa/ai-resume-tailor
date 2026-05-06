import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({
  apiKey: process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { resume, jobDescription, outputType } = await request.json();

    if (!resume || !jobDescription || !outputType) {
      return NextResponse.json(
        { error: 'Missing required fields: resume, jobDescription, outputType' },
        { status: 400 }
      );
    }

    const prompts: Record<string, string> = {
      resume: `You are an expert resume writer. Based on the following resume and job description, create a tailored version of the resume that highlights the most relevant skills, experiences, and achievements for this specific role.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Please provide a well-formatted, tailored resume that maintains the original structure but strategically emphasizes relevant experience and skills. Focus on ATS (Applicant Tracking System) optimization.`,

      coverLetter: `You are an expert cover letter writer. Based on the following resume and job description, write a compelling and professional cover letter that demonstrates how the candidate's skills and experience align with the job requirements.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Write a professional cover letter (3-4 paragraphs) that is personalized, concise, and compelling. Address the hiring manager professionally and demonstrate clear understanding of the role and company needs.`,

      interviewQuestions: `You are an expert interview coach. Based on the following resume and job description, generate a comprehensive list of interview questions that the candidate should prepare for. These questions should be specific to the role, company, technologies, and experience level.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Generate 15-20 interview questions covering:
1. Technical questions specific to the role
2. Behavioral questions based on their experience
3. Role-specific scenario-based questions
4. Company/industry relevant questions

Format each question clearly with a brief explanation of what the interviewer is looking for.`,
    };

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompts[outputType] || prompts.resume,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      return NextResponse.json(
        { error: 'Unexpected response type from Claude API' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { output: content.text },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error calling Claude API:', error);
    return NextResponse.json(
      { error: 'Failed to generate output. Please check your API key and try again.' },
      { status: 500 }
    );
  }
}
