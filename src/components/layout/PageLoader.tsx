import { Spinner } from "@/components/ui/spinner";

/**
 * Um componente de layout para exibir um spinner de carregamento centralizado na página inteira.
 * Ideal para indicar o carregamento inicial da aplicação ou de uma rota.
 */
export const PageLoader = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <Spinner className="h-8 w-8 text-primary" />
    </div>
  );
};
