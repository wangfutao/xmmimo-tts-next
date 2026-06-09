import {NextResponse} from "next/server";

const TTS_URL = process.env.TTS_URL!;
const TTS_MODEL = process.env.TTS_MODEL!;
const API_KEY = process.env.API_KEY!;

export async function POST(request: Request) {
    const {tone, emotion, dialect, role, voicer, content = '', customStyle} = await request.json();

    const voiceStyle = [tone, emotion, dialect, role].join(' ').trim();

    if (!content) {
        return Response.json('要转换的文本不能为空', {
            status: 400
        });
    }

    const body = {
        model: TTS_MODEL,
        messages: [
            {
                role: "user",
                content: customStyle
            },
            {
                role: "assistant",
                content: `${voiceStyle? '('+voiceStyle+')': ''}${content}`
            }
        ],
        audio: {
            format: "wav",
            voice: voicer,
        }
    }

    const response = await fetch(TTS_URL, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
            'api-key': API_KEY
        },
        body: JSON.stringify(body)
    })

    const data = await response.json();
    return NextResponse.json(data)

}