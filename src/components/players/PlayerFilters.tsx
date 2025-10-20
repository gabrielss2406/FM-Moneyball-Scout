import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Filter, X } from "lucide-react";
import { usePlayerStore } from "@/store/playerStore";

export function PlayerFilters() {
  const { filters, setFilters, applyFilters } = usePlayerStore();

  const updateFilter = (key: string, value: any) => {
    setFilters({ [key]: value });
  };

  const updateRangeFilter = (minKey: string, maxKey: string, value: number[]) => {
    if (value.length === 2) {
      setFilters({ [minKey]: value[0], [maxKey]: value[1] });
    }
  };


  const clearFilters = () => {
    setFilters({
      min_age: 15,
      max_age: 50,
      min_salary: 0,
      max_salary: 500000,
      min_games_avg: 0,
      max_games_avg: 50,
      contract_end_before: undefined,
      contract_end_after: undefined,
      min_avg_rating: 0,
      max_avg_rating: 10,
      min_height: 150,
      max_height: 220,
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            Filtros
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4" />
            Limpar
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Separator />

        {/* Age Range */}
        <div className="space-y-3">
          <Label>Idade</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_age, filters.max_age]}
              onValueChange={(value) => updateRangeFilter("min_age", "max_age", value)}
              max={50}
              min={15}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{filters.min_age} anos</span>
              <span>{filters.max_age} anos</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Salary Range */}
        <div className="space-y-3">
          <Label>Salário Mensal</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_salary, filters.max_salary]}
              onValueChange={(value) => updateRangeFilter("min_salary", "max_salary", value)}
              max={500000}
              min={0}
              step={1000}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>€ {filters.min_salary / 1000}k</span>
              <span>€ {filters.max_salary / 1000}k</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Games Average */}
        <div className="space-y-3">
          <Label>Média de Jogos</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_games_avg, filters.max_games_avg]}
              onValueChange={(value) => updateRangeFilter("min_games_avg", "max_games_avg", value)}
              max={50}
              min={0}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{filters.min_games_avg}</span>
              <span>{filters.max_games_avg}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Average Rating */}
        <div className="space-y-3">
          <Label>Nota Média</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_avg_rating, filters.max_avg_rating]}
              onValueChange={(value) => updateRangeFilter("min_avg_rating", "max_avg_rating", value)}
              max={10}
              min={0}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{filters.min_avg_rating.toFixed(1)}</span>
              <span>{filters.max_avg_rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Height */}
        <div className="space-y-3">
          <Label>Altura (cm)</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_height, filters.max_height]}
              onValueChange={(value) => updateRangeFilter("min_height", "max_height", value)}
              max={220}
              min={150}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{filters.min_height} cm</span>
              <span>{filters.max_height} cm</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Contract End Date */}
        <div className="space-y-3">
          <Label>Fim do Contrato</Label>
          <div className="flex gap-2">
            <Input
              type="date"
              value={filters.contract_end_after || ''}
              onChange={(e) => updateFilter("contract_end_after", e.target.value)}
              placeholder="Depois de"
            />
            <Input
              type="date"
              value={filters.contract_end_before || ''}
              onChange={(e) => updateFilter("contract_end_before", e.target.value)}
              placeholder="Antes de"
            />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={applyFilters} className="w-full">
          <Filter className="h-4 w-4 mr-2" />
          Aplicar Filtros
        </Button>
      </CardFooter>
    </Card>
  );
}
