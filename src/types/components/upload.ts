import { z } from 'zod';

export const uploadSchema = z.object({
  position: z.string().min(1, 'A posição é obrigatória'),
});

export interface UploadFile {
  id: string;
  file: File;
  name: string;
  status: "waiting" | "uploading" | "processing" | "completed" | "error";
  progress: number;
  position?: string;
  error?: string;
}