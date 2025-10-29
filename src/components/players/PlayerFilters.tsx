import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DatePicker } from "@/components/ui/date-picker";
import { Filter, X } from "lucide-react";
import { usePlayerStore } from "@/store/playerStore";
import { Filters } from "@/types/store";
import { useTranslate } from "@tolgee/react";

export function PlayerFilters() {
  const { t } = useTranslate();
  const { filters, setFilters, applyFilters, clearFilters } = usePlayerStore();

  const updateFilter = (key: keyof Filters, value: Filters[typeof key]) => {
    setFilters({ [key]: value });
  };

  const updateRangeFilter = (minKey: keyof Filters, maxKey: keyof Filters, value: number[]) => {
    if (value.length === 2) {
      setFilters({ [minKey]: value[0], [maxKey]: value[1] });
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-primary" />
            {t("filters-title")}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4" />
            {t("filters-clear")}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Separator />

        {/* Age Range */}
        <div className="space-y-3">
          <Label>{t("filters-age")}</Label>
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
              <span>{filters.min_age} {t("filters-years")}</span>
              <span>{filters.max_age} {t("filters-years")}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Salary Range */}
        <div className="space-y-3">
          <Label>{t("filters-salary")}</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_salary, filters.max_salary]}
              onValueChange={(value) => updateRangeFilter("min_salary", "max_salary", value)}
              max={1000000}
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
          <Label>{t("filters-games")}</Label>
          <div className="px-2">
            <Slider
              value={[filters.min_games, filters.max_games]}
              onValueChange={(value) => updateRangeFilter("min_games", "max_games", value)}
              max={100}
              min={0}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{filters.min_games}</span>
              <span>{filters.max_games}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Average Rating */}
        <div className="space-y-3">
          <Label>{t("filters-rating")}</Label>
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
          <Label>{t("filters-height")}</Label>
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
          <Label>{t("filters-contract-end")}</Label>
          <div className="flex flex-row gap-2">
            <div className="w-full">
              <Label className="text-xs font-light">{t("filters-after")}</Label>
              <DatePicker
                value={filters.contract_range_start}
                onChange={(value) => updateFilter("contract_range_start", value)}
                placeholder="dd/mm/aaaa"
              />
            </div>
            <div className="w-full">
              <Label className="text-xs font-light">{t("filters-before")}</Label>
              <DatePicker
                value={filters.contract_range_end}
                onChange={(value) => updateFilter("contract_range_end", value)}
                placeholder="dd/mm/aaaa"
              />
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={applyFilters} className="w-full">
          <Filter className="h-4 w-4 mr-2" />
          {t("filters-apply")}
        </Button>
      </CardFooter>
    </Card>
  );
}
