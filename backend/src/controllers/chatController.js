import { ambilStok, panggilAI } from "../services/aiService.js";

const chatController = {
  async chat(req, res) {
    try {
      const { pertanyaan, model = "gemini-3.8-flash" } = req.body || {};

      if (!pertanyaan || typeof pertanyaan !== "string" || !pertanyaan.trim()) {
        return res.status(400).json({
          success: false,
          message: "Pertanyaan tidak boleh kosong.",
        });
      }

      const { stok, batches, riwayat } = await ambilStok();
      const result = await panggilAI("/chat", {
        method: "POST",
        body: JSON.stringify({
          pertanyaan: pertanyaan.trim().slice(0, 500),
          model,
          stok,
          batches,
          riwayat,
        }),
      });

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      console.error("Chat AI Error:", error);
      return res.status(502).json({
        success: false,
        message: "Chatbot AI sedang tidak tersedia.",
      });
    }
  },
};

export default chatController;
