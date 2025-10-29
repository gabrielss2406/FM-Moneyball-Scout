import { AppLayout } from "@/components/layout/AppLayout";
import { UploadZone } from "@/components/upload/UploadZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Users, Zap, Check, X } from "lucide-react";
import { useViews } from "@/hooks/useViews";
import { useEditView } from "@/hooks/useEditView";
import { useDeleteView } from "@/hooks/useDeleteView";
import { POSITIONS } from "@/lib/constants";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useRef, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useLocation } from "react-router-dom";
import { useTranslate } from "@tolgee/react";

const Upload = () => {
  const { t } = useTranslate();
  const { data: views, isLoading, isError, error } = useViews();
  const { mutate: editViewMutation } = useEditView();
  const { mutate: deleteViewMutation } = useDeleteView();
  const [editingViewId, setEditingViewId] = useState<string | null>(null);
  const [editedViewName, setEditedViewName] = useState<string>("");
  const location = useLocation();
  const uploadZoneRef = useRef<{ openFileDialog: () => void }>(null);

  useEffect(() => {
    if (location.state?.openFileDialog && uploadZoneRef.current) {
      uploadZoneRef.current.openFileDialog();
    }
  }, [location.state]);

  const getPositionLabel = (value: string) => {
    return t(`position-${value}`);
  };

  const handleDelete = (viewId: string) => {
    deleteViewMutation(viewId);
  };

  const handleEdit = (viewId: string, currentName: string) => {
    setEditingViewId(viewId);
    setEditedViewName(currentName);
  };

  const handleConfirmEdit = (view: any) => {
    editViewMutation({ ...view, name: editedViewName });
    setEditingViewId(null);
    setEditedViewName("");
  };

  const handleCancelEdit = () => {
    setEditingViewId(null);
    setEditedViewName("");
  };

  if (isError) {
    console.error("Erro ao carregar visões:", error);
  }
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t("upload-page-title")}
          </h1>
          <p className="text-muted-foreground">
            {t("upload-page-subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <div>
            <UploadZone ref={uploadZoneRef} />
          </div>

          {/* Existing Views */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                {t("upload-existing-views")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading && <p>{t("upload-loading-views")}</p>}
              {isError && <p className="text-destructive">{t("upload-error-loading")}</p>}
              {views?.map((view) => (
                <div
                  key={view.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    {editingViewId === view.id ? (
                      <Input
                        value={editedViewName}
                        onChange={(e) => setEditedViewName(e.target.value)}
                        className="w-auto"
                      />
                    ) : (
                      <h3 className="font-medium text-foreground">{view.name}</h3>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(
                          new Date(view.lastUpdated).getTime() - 3 * 60 * 60 * 1000
                        ).toLocaleString("pt-BR", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {view.playersCount} {t("upload-players-count")}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={view.status === "ativo" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {getPositionLabel(view.status)}
                    </Badge>
                    <Button size="sm" variant="outline">
                      {t("upload-open-button")}
                    </Button>
                    {editingViewId === view.id ? (
                      <>
                        <Button size="sm" onClick={() => handleConfirmEdit(view)}>
                          <Check className="h-4 w-4" />
                          {t("upload-confirm-button")}
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                          <X className="h-4 w-4" />
                          {t("upload-cancel-button")}
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleEdit(view.id, view.name)}>
                        {t("upload-edit-button")}
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          {t("upload-delete-button")}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>{t("upload-delete-title")}</AlertDialogTitle>
                          <AlertDialogDescription>
                            {t("upload-delete-description", { viewName: view.name })}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>{t("upload-cancel-button")}</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(view.id)}>{t("upload-continue-button")}</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
              {!isLoading && !isError && views?.length === 0 && (
                <p className="text-muted-foreground">{t("upload-no-views")}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Upload;
