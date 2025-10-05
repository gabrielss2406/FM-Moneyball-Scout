import { useState, useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import api from '@/lib/api';
import { UploadFile } from '@/types/components/upload';
import { UploadVariables } from '@/types/hooks';

export const useUploadPlayerFile = () => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useMutation({
    mutationFn: async ({ file, onUploadProgress }: UploadVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          if (onUploadProgress) {
            onUploadProgress(percentCompleted);
          }
        },
      });

      return response.data;
    },
  });

  const handleFileSelection = useCallback((selectedFiles: File[]) => {
    if (!selectedFiles.length) return;

    const newFiles: UploadFile[] = selectedFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      status: 'waiting',
      progress: 0,
    }));

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  }, []);

  const handleUpload = (fileToUpload: UploadFile) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileToUpload.id ? { ...file, status: 'uploading' } : file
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
                ? { ...file, status: 'completed', progress: 100 }
                : file
            )
          );
        },
        onError: () => {
          setFiles((prevFiles) =>
            prevFiles.map((file) =>
              file.id === fileToUpload.id ? { ...file, status: 'error' } : file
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
        handleFileSelection(droppedFiles);
      }
    },
    [handleFileSelection]
  );

  const handleFileSelectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length > 0) {
      handleFileSelection(selectedFiles);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handlePositionChange = (fileId: string, position: string) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileId ? { ...file, position } : file
      )
    );
  };

  return {
    files,
    isDragOver,
    fileInputRef,
    handleUpload,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelectChange,
    openFileDialog,
    handlePositionChange,
  };
};