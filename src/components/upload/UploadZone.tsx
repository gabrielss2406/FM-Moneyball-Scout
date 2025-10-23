import { Upload, FileText, CheckCircle, AlertCircle, Send, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useUploadPlayerFile } from "@/hooks/useUploadPlayerFile";
import { UploadFile } from "@/types/components/upload";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { POSITIONS } from "@/lib/constants";
import React, { forwardRef, useImperativeHandle } from 'react';

export const UploadZone = forwardRef((props, ref) => {
  const {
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
  } = useUploadPlayerFile();

  useImperativeHandle(ref, () => ({
    openFileDialog,
  }));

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

  const getStatusText = (status: UploadFile["status"], error?: string) => {
    switch (status) {
      case "waiting":
        return "Aguardando para enviar";
      case "uploading":
        return "Enviando...";
      case "processing":
        return "Processando dados do FM...";
      case "completed":
        return "Pronto para análise";
      case "error":
        return error || "Falha no envio";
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
            Arraste seus arquivos HTML do FM para cá
          </h3>
          <p className="text-muted-foreground mb-4">
            ou clique para procurar em seus arquivos
          </p>
          <Button className="bg-gradient-primary pointer-events-none">
            Selecionar Arquivos
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelectChange}
            accept=".html,text/html"
            className="hidden"
          />
          <p className="text-xs text-muted-foreground mt-3">
            Suporta: Exportações HTML do Football Manager de até 1MB
          </p>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium mb-4">Fila de Envios</h3>
            <div className="space-y-4">
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-3">
                  {getStatusIcon(file.status)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {getStatusText(file.status, file.error)}
                    </p>
                  </div>
                  {file.status === "waiting" && (
                    <div className="flex items-center gap-2">
                      <Select
                        onValueChange={(value) =>
                          handlePositionChange(file.id, value)
                        }
                        defaultValue={file.position}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Selecione a posição" />
                        </SelectTrigger>
                        <SelectContent>
                          {POSITIONS.map((pos) => (
                            <SelectItem key={pos.value} value={pos.value}>
                              {pos.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpload(file)}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Enviar
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveFile(file.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  {file.status === "error" && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRetry(file.id)}
                      >
                        Tentar Novamente
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveFile(file.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  {(file.status === "uploading" ||
                    file.status === "completed") && (
                      <div className="flex items-center gap-2 w-[200px]">
                        <Progress value={file.progress ?? (file.status === "completed" ? 100 : 0)} className="flex-1 h-2" />
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveFile(file.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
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
})