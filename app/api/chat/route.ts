import {chatRequestSchema} from "@/lib/validation"

export async function POST(request: Request) {

    try {
        const body = await request.json();
        const data = chatRequestSchema.parse(body)

        return Response.json({
            message: data.message
        });

    } catch (error) {
        return Response.json({
            error: "Issue"
        }, { status: 400 }
        );
    }
};