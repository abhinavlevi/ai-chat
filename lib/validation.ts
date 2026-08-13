import * as z from "zod"

export const chatRequestSchema = z.object({
    message: z.string().trim().min(1).max(4000)

});

const input = {message: "Hello",}

const data = chatRequestSchema.parse(input);

console.log(data)