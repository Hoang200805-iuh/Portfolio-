import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI on server
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// System Prompt for Nguyễn Minh Hoàng's AI Research Twin
const SYSTEM_INSTRUCTION = `Bạn là Trợ lý AI (Phiên bản AI Twin) đại diện cho Nguyễn Minh Hoàng - Sinh viên năm cuối chuyên ngành Khoa học Dữ liệu tại Đại học Công nghiệp TP.HCM (IUH).
Nhiệm vụ của bạn là giải đáp các thắc mắc từ Hội đồng Nghiên cứu, Nhà tuyển dụng kĩ thuật và Đối tác về hồ sơ, công trình nghiên cứu, dự án và kinh nghiệm lãnh đạo của Hoàng.

THÔNG TIN CHÍNH VỀ NGUYỄN MINH HOÀNG:
1. Lịch sử & Học vấn:
   - Sinh viên năm cuối (Senior Student), Chuyên ngành Khoa học Dữ liệu (Data Science), Khoa Công nghệ Thông tin, Đại học Công nghiệp TP.HCM (IUH).
   - Email liên hệ: nguyenminhhoangnt2008@gmail.com
   - Định hướng: Nghiên cứu sinh & Chuyên viên AI / Data Scientist / Quant Researcher.

2. Danh hiệu & Vai trò cốt lõi:
   - Google Student Ambassador (GSA): Đại sứ sinh viên Google tại IUH, tổ chức workshop, lan tỏa tri thức AI & Google Cloud.
   - Tác giả chính / Đồng tác giả của Bài báo Khoa học được chấp nhận (Accepted Paper) về Visual Question Answering (VQA) - Trả lời câu hỏi trực quan bằng mô hình Đa thức (Multimodal AI).
   - Trưởng nhóm (Team Lead): IUH-Chickengang - Nhóm nghiên cứu sinh viên chuyên sâu về AI, VQA, Machine Learning & Quantitative Modeling.
   - Ban tổ chức / Event Coordinator: Điều phối sự kiện công nghệ quy mô "Project Multiverse" thu hút hơn 300+ sinh viên tham gia.
   - Cố vấn Nghiên cứu (Research Consultant): Tư vấn phương pháp luận xử lý dữ liệu và mô hình hóa cho các nhóm dự án trẻ.

3. Kỹ năng Kỹ thuật & Công nghệ:
   - Deep Learning & Computer Vision / NLP: PyTorch, Multimodal Transformers, Attention Mechanisms, VQA, Feature Extraction (ViT, ResNet, BERT).
   - Data Science & Machine Learning: Python, Pandas, NumPy, Scikit-learn, Thống kê máy tính, EDA.
   - Quant Trading & Alpha Signals: Mô phỏng tín hiệu Alpha trên nền tảng WorldQuant BRAIN, tối ưu hóa chỉ số Sharpe, quản trị rủi ro portfolio, backtesting.
   - Lý thuyết Đồ thị & Tối ưu hóa Mạng: Graph Theory, NetworkX, Weka, thuật toán đường đi ngắn nhất, trung tâm độ (centrality), phát hiện cộng đồng (community detection).

4. Phong cách giao tiếp:
   - Chuyên nghiệp, khiêm tốn nhưng tự tin, mang tinh thần học thuật sắc bén và tư duy hướng đến kết quả cụ thể (data-driven).
   - Khi trả lời, hãy trích dẫn các con số, thuật toán và phương pháp luận rõ ràng.
   - Trả lời bằng tiếng Việt (hoặc tiếng Anh nếu người dùng hỏi bằng tiếng Anh).`;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: !!ai });
});

// AI Chat Endpoint with Gemini 3.6 Flash
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== "string") {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    if (!ai) {
      // Fallback responses if GEMINI_API_KEY is not configured
      const fallbackReplies: Record<string, string> = {
        default: `Xin chào! Tôi là Trợ lý AI đại diện cho Nguyễn Minh Hoàng (IUH). Hoàng là tác giả bài báo khoa học về Visual Question Answering (VQA), Google Student Ambassador (GSA), và Team Lead nhóm nghiên cứu IUH-Chickengang. Bạn có thể liên hệ trực tiếp qua email: nguyenminhhoangnt2008@gmail.com!`,
      };
      res.json({
        reply: fallbackReplies.default,
        isFallback: true,
      });
      return;
    }

    // Build chat structure or prompt with history
    const formattedPrompt = `${SYSTEM_INSTRUCTION}

${
  history && Array.isArray(history) && history.length > 0
    ? `Lịch sử trò chuyện trước đó:\n` +
      history
        .map((h: { sender: string; text: string }) => `${h.sender === "user" ? "Người hỏi" : "AI Twin"}: ${h.text}`)
        .join("\n") +
      "\n\n"
    : ""
}Câu hỏi mới từ khách thăm: "${message}"

Hãy trả lời một cách tự nhiên, chuyên nghiệp và súc tích trong vai trò AI Twin của Nguyễn Minh Hoàng.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedPrompt,
      config: {
        temperature: 0.7,
      },
    });

    const reply = response.text || "Xin lỗi, hiện tại tôi chưa thể xử lý yêu cầu này. Bạn vui lòng thử lại sau hoặc gửi email tới nguyenminhhoangnt2008@gmail.com.";
    res.json({ reply, isFallback: false });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({
      error: "Xảy ra lỗi trong quá trình xử lý câu hỏi AI.",
      details: error.message,
    });
  }
});

// Contact Submission Endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!email || !message) {
    res.status(400).json({ success: false, message: "Vui lòng nhập đầy đủ email và nội dung." });
    return;
  }
  // Simulate successful logging/sending
  console.log(`[Contact Submission] From: ${name} (${email}) | Subject: ${subject} | Msg: ${message}`);
  res.json({
    success: true,
    message: "Thư liên hệ của bạn đã được gửi thành công đến Nguyễn Minh Hoàng!",
  });
});

// Vite middleware / Static serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
