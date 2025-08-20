import type { Channel, StreamChat, User } from "stream-chat";

export interface AIAgent {
    user? : User,
    channel : Channel,
    chatClient : StreamChat,
    getLastInteraction : () => number,
    init : () => Promise<void>,
    dispose : () => Promise<void>
}

export enum AgentPlatform {
    OPENAI = "openai",
    WRITING_ASSISTANT = "writing_assistant"
}

export interface WritingMessage{
    custom?: {
        suggestions?: string[];
        writingtask?: string;
        messageType?: "user_input" | "ai_response" | "system_message";
    }
}