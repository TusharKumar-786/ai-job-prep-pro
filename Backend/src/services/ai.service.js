
const { GoogleGenAI } = require('@google/genai');
const { z } = require('zod');
const puppeteer = require("puppeteer");
const interviewReportModel = require('../models/interviewReport.model');
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// Zod Schema for Validation
const interviewReportSchema = z.object({

    matchScore: z.number().min(0).max(100),

    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string()
        })
    ),

    skillGaps: z.array(
        z.object({
            skill: z.string(),
            severity: z.enum(['low', 'medium', 'high'])
        })
    ),

    preparationPlan: z.array(
        z.object({
            day: z.number(),
            focus: z.string(),
            tasks: z.array(z.string())
        })
    ),

    // Added title
    title: z.string().describe(
        "The title of the job for which the interview report is generated"
    )

});


// Explicit JSON Schema for Gemini
const responseSchema = {
    type: "object",
    properties: {
        matchScore: {
            type: "number"
        },

        technicalQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },

        behavioralQuestions: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    question: { type: "string" },
                    intention: { type: "string" },
                    answer: { type: "string" }
                },
                required: ["question", "intention", "answer"]
            }
        },

        skillGaps: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    skill: { type: "string" },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"]
                    }
                },
                required: ["skill", "severity"]
            }
        },

        preparationPlan: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    day: { type: "number" },
                    focus: { type: "string" },
                    tasks: {
                        type: "array",
                        items: { type: "string" }
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        },

        // Added title
        title: {
            type: "string"
        }
    },

    required: [
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan",
        "title"
    ]
};


// Generate Interview Report
async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription
}) {

    const prompt = `
        You are an expert technical interviewer.

        Analyze the following candidate profile:

        Resume:
        ${resume}

        Self Description:
        ${selfDescription}

        Job Description:
        ${jobDescription}

        Generate a detailed interview preparation report.

        IMPORTANT:
        - Generate technical questions as objects.
        - Generate behavioral questions as objects.
        - Generate skill gaps as objects.
        - Generate preparation plan as objects.
        - Every question object must have question, intention and answer.
        - Every skill gap must have skill and severity.
        - Every preparation plan object must have numeric day,
          focus and tasks as an array of strings.
        - Include the title of the job for which the interview report is generated.
        - Do not use flat arrays of strings.
        - Do not omit any required field.
    `;

    try {

        const response = await ai.models.generateContent({

            model: "gemini-3.5-flash-lite",

            contents: prompt,

            config: {
                responseMimeType: "application/json",
                responseJsonSchema: responseSchema
            }

        });

        console.log("RAW GEMINI RESPONSE:", response.text);

        const report = JSON.parse(response.text);

        // Validate response
        const validatedReport = interviewReportSchema.parse(report);

        console.log("Interview Report Generated Successfully");

        return validatedReport;

    } catch (error) {

        console.error("Gemini API Error:", error);

        throw error;

    }

}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    try {
        const page = await browser.newPage();

        await page.setContent(htmlContent, {
            waitUntil: "networkidle0"
        });

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true
        });

        return pdfBuffer;

    } finally {
        await browser.close();
    }
}

async function generateResumePdf({
    resume,
    selfDescription,
    jobDescription
}) {
    const resumePdfSchema = z.object({
        html: z.string()
    });

    const prompt = `
        Generate a professional, ATS-friendly resume.

        Candidate Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}

        Return a JSON object containing only one field:
        html

        The html field must contain complete, properly styled HTML.
        Include CSS inside the HTML.
        Do not include Markdown code fences.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: zodToJsonSchema(resumePdfSchema)
        }
    });

    const jsonContent = resumePdfSchema.parse(
        JSON.parse(response.text)
    );

    return await generatePdfFromHtml(jsonContent.html);
}
module.exports = {generateInterviewReport, generateResumePdf};
