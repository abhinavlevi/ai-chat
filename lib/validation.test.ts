import { chatRequestSchema } from "../lib/validation"
import { describe, it, expect } from "vitest";

describe("chatRequestSchema", () => {
    it("Accept A VAlid Value", () => {
        const input = {
            message: "  Hello  "
        }

        const result = chatRequestSchema.parse(input);

        expect(result.message).toBe("Hello")
    })

    it("Valid Message", () => {
        const input = {
            message: "hello"
        }

        const result = chatRequestSchema.parse(input);

        expect(result.message).toBe("hello")
    })

    it("Accept A VAlid Value", () => {
        const input = {
            message: "  hello"
        }

        const result = chatRequestSchema.parse(input);

        expect(result.message).toBe("hello")
    })

    it("rejects a whitespace-only message", () => {
        expect(() => {
            chatRequestSchema.parse({
                message: "    ",
            });
        }).toThrow();
    })

    it("Over Character", () => {
        expect(() => {
            chatRequestSchema.parse({
                message: "h".repeat(4001),
            });
        }).toThrow();
    })
});