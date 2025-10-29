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
import { useTranslate } from "@tolgee/react";

export const UploadZone = forwardRef((props, ref) => {
  const { t } = useTranslate();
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

  const getPositionLabel = (value: string) => {
    return t(`position-${value}`);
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

  const getStatusText = (status: UploadFile["status"], error?: string) => {
    switch (status) {
      case "waiting":
        return t("upload-status-waiting");
      case "uploading":
        return t("upload-status-uploading");
      case "processing":
        return t("upload-status-processing");
      case "completed":
        return t("upload-status-completed");
      case "error":
        return error || t("upload-status-error");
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
            {t("upload-zone-title")}
          </h3>
          <p className="text-muted-foreground mb-4">
            {t("upload-zone-subtitle")}
          </p>
          <Button className="bg-gradient-primary pointer-events-none">
            {t("upload-zone-button")}
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelectChange}
            accept=".html,text/html"
            className="hidden"
          />
          <p className="text-xs text-muted-foreground mt-3">
            {t("upload-zone-support")}
          </p>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium mb-4">{t("upload-queue-title")}</h3>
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
                          <SelectValue placeholder={t("upload-position-placeholder")} />
                        </SelectTrigger>
                        <SelectContent>
                          {POSITIONS.map((pos) => (
                            <SelectItem key={pos.value} value={pos.value}>
                              {getPositionLabel(pos.value)}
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
                        {t("upload-send-button")}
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
                        {t("upload-retry-button")}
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