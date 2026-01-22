/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GROQ_API_KEY: string
  readonly VITE_HUGGINGFACE_API_KEY: string
  readonly VITE_OPENROUTER_API_KEY: string
  readonly VITE_GOOGLE_GEMINI_API_KEY: string
  readonly VITE_COHERE_API_KEY: string
  readonly VITE_MISTRAL_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
