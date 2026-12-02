import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Chỉ hỗ trợ gửi yêu cầu POST." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "Máy chủ chưa được cấu hình dịch vụ tạo ảnh. Người quản lý website cần thêm OPENAI_API_KEY trong phần biến môi trường."
    });
  }
  try {
    const prompt = String(req.body?.prompt || "").trim();
    if (!prompt || prompt.length > 1800) {
      return res.status(400).json({ error: "Mô tả ảnh đang trống hoặc quá dài." });
    }
    const result = await client.images.generate({
      model: "gpt-image-2",
      prompt,
      size: "1024x1024"
    });
    const image = result.data?.[0]?.b64_json;
    if (!image) throw new Error("Dịch vụ AI không trả về dữ liệu ảnh.");
    return res.status(200).json({ image });
  } catch (error) {
    console.error("Image generation error:", error?.message || error);
    return res.status(500).json({ error: "Chưa tạo được ảnh. Hãy thử lại sau." });
  }
}