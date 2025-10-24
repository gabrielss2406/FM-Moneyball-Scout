"use client"

import * as React from "react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerProps {
  value?: string;
  onChange: (value?: string) => void;
  placeholder?: string;
}

export function DatePicker({ value, onChange, placeholder }: DatePickerProps) {
  const [date, setDate] = React.useState<Date | undefined>(value ? new Date(value) : undefined);
  const [inputValue, setInputValue] = React.useState<string>(
    value ? format(new Date(value), "dd/MM/yyyy") : ""
  );
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);

  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate) {
      setInputValue(format(newDate, "dd/MM/yyyy"));
      onChange(format(newDate, "yyyy-MM-dd"));
    } else {
      setInputValue("");
      onChange(undefined);
    }
    setIsPopoverOpen(false);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const str = e.target.value;
    setInputValue(str);
    // Attempt to parse the date if the input matches a common date format
    // This is a simplified parsing, a more robust solution might be needed for production
    const parsedDate = new Date(str);
    if (!isNaN(parsedDate.getTime())) {
      setDate(parsedDate);
      onChange(format(parsedDate, "yyyy-MM-dd"));
    } else if (str === "") {
      setDate(undefined);
      onChange(undefined);
    }
  };

  React.useEffect(() => {
    if (value) {
      const newDate = new Date(value);
      setDate(newDate);
      setInputValue(format(newDate, "dd/MM/yyyy"));
    } else {
      setDate(undefined);
      setInputValue("");
    }
  }, [value]);

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <div className="relative">
        <Input
          type="text"
          placeholder={placeholder || "Pick a date"}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setIsPopoverOpen(true)}
          className="w-full pr-10"
        />
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className="absolute right-0 top-0 h-full px-3 rounded-l-none"
            onClick={() => setIsPopoverOpen((prev) => !prev)}
          >
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
      </div>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateChange}
          initialFocus
          locale={ptBR}
        />
      </PopoverContent>
    </Popover>
  )
}
