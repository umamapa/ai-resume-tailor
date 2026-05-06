# AI Resume Tailor

An AI-powered web application that helps you tailor your resume, generate cover letters, and prepare for interviews using Claude AI.

## Features

- **Tailored Resume Generation**: Customize your resume for specific job descriptions
- **Cover Letter Generation**: Create professional, personalized cover letters
- **Interview Question Preparation**: Get role-specific interview questions
- **Multiple Export Options**: Download as PDF or text format
- **Copy to Clipboard**: Easy content sharing
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14 with React
- **Backend**: Next.js API Routes
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API
- **PDF Export**: jsPDF + html2canvas

## Prerequisites

- Node.js 18+ and npm
- Anthropic API Key (get it from [console.anthropic.com](https://console.anthropic.com/))

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_ANTHROPIC_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual Anthropic API key.

## Running the Application

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Usage

1. **Paste Your Resume**: Provide your current resume in text or markdown format
2. **Paste Job Description**: Provide the target job description
3. **Select Output Type**:
   - Tailored Resume
   - Cover Letter
   - Interview Questions
4. **Click Generate**: The AI will process the information
5. **Export or Copy**: Download as PDF/text or copy to clipboard

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-output/
│   │       └── route.ts       # Claude API integration
│   ├── layout.tsx             # App layout
│   ├── page.tsx               # Main page
│   └── globals.css            # Global styles
├── components/
│   ├── ResumeForm.tsx         # Input form component
│   └── OutputDisplay.tsx      # Output display component
└── ...
```

## API Endpoint

### POST `/api/generate-output`

**Request body:**
```json
{
  "resume": "Your resume text",
  "jobDescription": "Job description text",
  "outputType": "resume|coverLetter|interviewQuestions"
}
```

**Response:**
```json
{
  "output": "Generated content..."
}
```

## Environment Variables

- `NEXT_PUBLIC_ANTHROPIC_API_KEY`: Your Anthropic API key (required)

## Troubleshooting

### API Key Not Found
- Ensure `.env.local` file exists in the root directory
- Verify the API key is correct (from [console.anthropic.com](https://console.anthropic.com/))
- Restart the development server after adding the key

### PDF Export Issues
- The PDF export uses html2canvas which may have limitations with complex CSS
- For best results, ensure your content doesn't exceed 3-4 pages

### Rate Limiting
- Claude API has rate limits; check [console.anthropic.com](https://console.anthropic.com/) for usage

## Deployment

### Deploy to Vercel

1. Push your project to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variable: `NEXT_PUBLIC_ANTHROPIC_API_KEY`
4. Deploy

### Deploy to Other Platforms

Make sure to:
- Set the `NEXT_PUBLIC_ANTHROPIC_API_KEY` environment variable
- Use Node.js 18+ runtime
- Run `npm install && npm run build` before starting

## Limitations

- API calls depend on [Anthropic API quotas](https://console.anthropic.com/)
- PDF export may not preserve all formatting in complex documents
- Large resumes may require multiple API calls

## Support

For issues or feature requests, please open an issue on GitHub.

---

**Built with ❤️ using Claude AI and Next.js**

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
