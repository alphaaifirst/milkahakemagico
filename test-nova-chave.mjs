import { GoogleGenerativeAI } from "@google/generative-ai";
import { readFileSync } from "fs";

const envContent = readFileSync(".env", "utf-8");
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=(.+)/);
const GEMINI_API_KEY = apiKeyMatch ? apiKeyMatch[1].trim() : "";

console.log("=== TESTE COM A NOVA CHAVE ===");
console.log(`Chave: ${GEMINI_API_KEY.substring(0, 8)}...${GEMINI_API_KEY.slice(-4)}`);

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

async function run() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
        const result = await model.generateContent("Oi");
        console.log("✅ Sucesso:", result.response.text());
    } catch (e) {
        console.error("❌ Erro ao chamar a API:");
        console.error(e.message);
    }
}

run();
