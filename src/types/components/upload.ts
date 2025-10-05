export interface UploadFile {
  id: string;
  file: File;
  name: string;
  status: "waiting" | "uploading" | "processing" | "completed" | "error";
  progress: number;
  position?: string;
}