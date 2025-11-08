import axios from "axios";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

// ✅ Correct and current Gemini endpoints
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";
//const GEMINI_FILE_BASE = "https://generativelanguage.googleapis.com/v1beta";

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

interface FileUploadResponse {
  file: {
    name: string;
    uri: string;
    mimeType: string;
  };
}

// ▶️ Detect if user entered YouTube URL
const isYouTubeUrl = (text: string): string | null => {
  const youtubeRegex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = text.match(youtubeRegex);
  console.log(match);
  
  return match ? match[1] : null;
};

// 💬 Send plain text or YouTube prompt
export const sendTextPrompt = async (prompt: string): Promise<string> => {
  const videoId = isYouTubeUrl(prompt);
  if (videoId) return sendYouTubePrompt(videoId);

  const response = await axios.post<GeminiResponse>(
    `${GEMINI_API_BASE}/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      contents: [{ parts: [{ text: prompt }] }],
    }
  );

  return response.data.candidates[0]?.content?.parts[0]?.text || "No response";
};

// 📎 Upload any file (PDF, image, etc.)
export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post<FileUploadResponse>(
    `https://generativelanguage.googleapis.com/upload/v1beta/files?key=${GEMINI_API_KEY}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  console.log(response.data);
  

  return response.data.file.uri;
};

// 📄 Send prompt + file reference
export const sendFilePrompt = async (
  prompt: string,
  file: File
): Promise<string> => {
  const fileUri = await uploadFile(file);
  const mimeType = file.type;
  const modelName = "gemini-2.0-flash"; 

  const response = await axios.post<GeminiResponse>(
    `${GEMINI_API_BASE}/models/${modelName}:generateContent?key=${GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            { fileData: { mimeType, fileUri } },
            { text: prompt || "Analyze this file and provide insights." },
          ],
        },
      ],
    }
  );

  return response.data.candidates[0]?.content?.parts[0]?.text || "No response";
};

export async function sendYouTubePrompt(videoId: string) {

  // 1️⃣ Fetch video details from YouTube Data API
  const videoResponse = await axios.get(
    `https://www.googleapis.com/youtube/v3/videos`,
    {
      params: {
        part: "snippet,contentDetails,statistics",
        id: videoId,
        key: YOUTUBE_API_KEY,
      },
    }
  );

  const video = videoResponse.data.items[0];
  if (!video) return "❌ Video not found.";

  const { title, description, tags, channelTitle } = video.snippet;
  const { viewCount, likeCount } = video.statistics;
  const { duration } = video.contentDetails;

  const context = `
Title: ${title}
Description: ${description}
Tags: ${tags?.join(", ") || "No tags"}
Channel: ${channelTitle}
Views: ${viewCount}
Likes: ${likeCount}
Duration: ${duration}
`;

  // 2️⃣ Ask Gemini to generate a meaningful summary
  const geminiResponse = await axios.post(
    `${GEMINI_API_BASE}/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: `Here are the details of a YouTube video:\n${context}\n\nBased on this information, explain what this video might cover and summarize it in detail.`,
            },
          ],
        },
      ],
    }
  );

  return (
    geminiResponse.data.candidates[0]?.content?.parts[0]?.text ||
    "⚠️ No response from Gemini."
  );
}