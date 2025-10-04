import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlayerFilters } from "@/components/players/PlayerFilters";
import { PlayersTable } from "@/components/players/PlayersTable";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Filter, ChevronsUpDown } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { mockPlayers } from "@/components/players/PlayersTable";

const Analysis = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const { players, setPlayers } = usePlayerStore();

  useEffect(() => {
    // TODO: Remove this when API is connected
    setPlayers(mockPlayers);
  }, [setPlayers]);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Player Analysis
            </h1>
            <p className="text-muted-foreground">
              Deep dive into player data with advanced filters.
            </p>
          </div>
        </div>

        <Collapsible open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
          <div className="flex items-center justify-end mb-4">
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                <span>{isFiltersOpen ? "Hide" : "Show"} Filters</span>
                <ChevronsUpDown className="h-4 w-4 ml-2" />
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent>
            <PlayerFilters onFiltersChange={() => {}} />
          </CollapsibleContent>
        </Collapsible>

        <PlayersTable players={players} />
      </div>
    </AppLayout>
  );
};

export default Analysis;