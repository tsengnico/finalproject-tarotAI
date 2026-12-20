/**
 * Cloudflare Worker: 迴光之境 AI 塔羅 API 代理伺服器
 * 目的：安全隱藏 Groq API Key，避免前端 GitHub Pages 暴露金鑰，並處理 CORS 跨域請求。
 *
 * 部署方式：
 * 1. 前往 Cloudflare Dashboard -> Workers & Pages -> Create Worker
 * 2. 將本檔案程式碼貼上並部署
 * 3. 在 Settings -> Variables -> Secrets 中新增變數：
 *    GROQ_API_KEY = 你的 Groq API Key
 */

export default {
  async fetch(request, env) {
    // 允許 CORS 跨域（正式上線建議將 * 改為你的 GitHub Pages 網址）
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    // 處理預檢請求 (OPTIONS)
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
    }

    try {
      const { messages, model = "llama-3.3-70b-versatile" } = await request.json();

      if (!env.GROQ_API_KEY) {
        return new Response(
          JSON.stringify({ error: "伺服器尚未設定 GROQ_API_KEY 環境變數" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          max_tokens: 1024,
        }),
      });

      const data = await groqRes.json();
      return new Response(JSON.stringify(data), {
        status: groqRes.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(
        JSON.stringify({ error: "Worker 處理請求失敗", detail: err.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
  },
};
