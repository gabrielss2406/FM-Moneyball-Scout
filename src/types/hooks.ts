export interface UploadVariables {
  file: File;
  onUploadProgress: (progress: number) => void;
  position?: string;
}