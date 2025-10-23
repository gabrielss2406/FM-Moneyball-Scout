import { useState, useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { uploadSchema } from '@/types/components/upload';
import api from '@/lib/api';
import { UploadFile } from '@/types/components/upload';
import { UploadVariables } from '@/types/hooks';
import { useToast } from '../hooks/use-toast';

const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1MB

export const useUploadPlayerFile = () => {
  const { toast } = useToast();
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = useMutation({
    mutationFn: async ({ file, position, onUploadProgress }: UploadVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post(`/views/html/${position}`, formData, {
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

    const validFiles: File[] = [];
    const oversizedFiles: File[] = [];

    selectedFiles.forEach(file => {
      if (file.size > MAX_FILE_SIZE) {
        oversizedFiles.push(file);
      } else {
        validFiles.push(file);
      }
    });

    if (oversizedFiles.length > 0) {
      toast({
        title: "Arquivo muito grande",
        description: `Os seguintes arquivos excedem o limite de 1MB: ${oversizedFiles.map(file => file.name).join(", ")}`,
        variant: "destructive",
      });
    }

    if (validFiles.length === 0) return;

    const newFiles: UploadFile[] = validFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      name: file.name,
      status: 'waiting',
      progress: 0,
    }));

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  }, [toast]);

  const handleUpload = (fileToUpload: UploadFile) => {
    const validationResult = uploadSchema.safeParse(fileToUpload);

    if (!validationResult.success) {
      const errorMessage = validationResult.error.errors[0].message;
      setFiles((prevFiles) =>
        prevFiles.map((file) =>
          file.id === fileToUpload.id ? { ...file, status: 'error', error: errorMessage } : file
        )
      );
      toast({
        title: 'Erro de Validação',
        description: "Preencha todos os campos corretamente.",
        variant: 'destructive',
      });
      return;
    }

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
      { file: fileToUpload.file, position: fileToUpload.position, onUploadProgress },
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

  const handleRetry = (fileId: string) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileId
          ? { ...file, status: 'waiting', error: undefined, progress: 0 }
          : file
      )
    );
  };

  const handleRemoveFile = (fileId: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== fileId));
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
    handleRetry,
    handleRemoveFile,
  };
};