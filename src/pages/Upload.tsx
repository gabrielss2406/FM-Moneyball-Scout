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

const Upload = () => {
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
    const position = POSITIONS.find(pos => pos.value === value);
    return position ? position.label : value;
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
            Upload e Gestão de Dados
          </h1>
          <p className="text-muted-foreground">
            Importe arquivos HTML do Football Manager e gerencie seus bancos de dados de jogadores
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
                Visões Existentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading && <p>Carregando visões...</p>}
              {isError && <p className="text-destructive">Erro ao carregar visões.</p>}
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
                        {view.playersCount} jogadores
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
                      Abrir
                    </Button>
                    {editingViewId === view.id ? (
                      <>
                        <Button size="sm" onClick={() => handleConfirmEdit(view)}>
                          <Check className="h-4 w-4" />
                          Confirmar
                        </Button>
                        <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                          <X className="h-4 w-4" />
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleEdit(view.id, view.name)}>
                        Editar
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive">
                          Excluir
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Esta ação não pode ser desfeita. Isso excluirá permanentemente a visão "{view.name}" e removerá seus dados de nossos servidores.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(view.id)}>Continuar</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
              {!isLoading && !isError && views?.length === 0 && (
                <p className="text-muted-foreground">Nenhuma visão existente.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Upload;
