import { useState, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, CheckCircle, AlertCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUploadPlayerFile } from "@/hooks/useUploadPlayerFile";

interface UploadFile {
  id: string;
  file: File;
  name: string;
  status: "waiting" | "uploading" | "processing" | "completed" | "error";
  progress: number;
}

export function UploadZone() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useUploadPlayerFile();

  const handleFileSelection = useCallback((selectedFile: File) => {
    if (!selectedFile) return;

    const newFile: UploadFile = {
      id: Math.random().toString(36).substr(2, 9),
      file: selectedFile,
      name: selectedFile.name,
      status: "waiting",
      progress: 0,
    };

    setFiles((prevFiles) => [...prevFiles, newFile]);
  }, []);

  const handleUpload = (fileToUpload: UploadFile) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileToUpload.id ? { ...file, status: "uploading" } : file
      )
    );

    const onUploadProgress = (progress: number) => {
      setFiles((prevFiles) =>
        prevFiles.map((file) =>
          file.id === fileToUpload.id ? { ...file, progress } : file
        )
      );
    };

    uploadMutation.mutate(
      { file: fileToUpload.file, onUploadProgress },
      {
        onSuccess: () => {
          setFiles((prevFiles) =>
            prevFiles.map((file) =>
              file.id === fileToUpload.id
                ? { ...file, status: "completed", progress: 100 }
                : file
            )
          );
        },
        onError: () => {
          setFiles((prevFiles) =>
            prevFiles.map((file) =>
              file.id === fileToUpload.id ? { ...file, status: "error" } : file
            )
          );
        },
      }
    );
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (droppedFiles.length > 0) {
        handleFileSelection(droppedFiles[0]);
      }
    },
    [handleFileSelection]
  );

  const handleFileSelectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelection(selectedFile);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const getStatusIcon = (status: UploadFile["status"]) => {
    switch (status) {
      case "waiting":
        return <FileText className="h-4 w-4 text-muted-foreground" />;
      case "uploading":
      case "processing":
        return <FileText className="h-4 w-4 text-accent animate-pulse" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusText = (status: UploadFile["status"]) => {
    switch (status) {
      case "waiting":
        return "Waiting to upload";
      case "uploading":
        return "Uploading...";
      case "processing":
        return "Processing FM data...";
      case "completed":
        return "Ready for analysis";
      case "error":
        return "Upload failed";
    }
  };

  return (
    <div className="space-y-6">
      <Card
        className={cn(
          "border-2 border-dashed transition-colors cursor-pointer",
          isDragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Upload className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">
            Drop your FM HTML files here
          </h3>
          <p className="text-muted-foreground mb-4">
            or click to browse your files
          </p>
          <Button className="bg-gradient-primary pointer-events-none">
            Select Files
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelectChange}
            accept=".html,text/html"
            className="hidden"
          />
          <p className="text-xs text-muted-foreground mt-3">
            Supports: HTML exports from Football Manager
          </p>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium mb-4">Upload Queue</h3>
            <div className="space-y-4">
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-3">
                  {getStatusIcon(file.status)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {getStatusText(file.status)}
                    </p>
                  </div>
                  {file.status === "waiting" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpload(file)}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send to API
                    </Button>
                  )}
                  {(file.status === "uploading" ||
                    file.status === "completed") && (
                    <div className="w-24">
                      <Progress value={file.progress} className="h-2" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}