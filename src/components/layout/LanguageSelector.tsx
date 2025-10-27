import { useTolgee } from "@tolgee/react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ReactCountryFlag from "react-country-flag";
import { useLanguageStore } from "@/store/languageStore";

export function LanguageSelector() {
  const tolgee = useTolgee();
  const { language, setLanguage } = useLanguageStore();

  const changeLanguage = (lang: string) => {
    tolgee.changeLanguage(lang);
    setLanguage(lang);
  };

  return (
    <Select onValueChange={changeLanguage} defaultValue={language}>
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder="Idioma" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pt-BR">
          <div className="flex items-center gap-2">
            <ReactCountryFlag countryCode="BR" svg style={{ width: '1.5em', height: '1.5em' }} />
            Português-BR
          </div>
        </SelectItem>
        <SelectItem value="en">
          <div className="flex items-center gap-2">
            <ReactCountryFlag countryCode="US" svg style={{ width: '1.5em', height: '1.5em' }} />
            English
          </div>
        </SelectItem>
        <SelectItem value="es">
          <div className="flex items-center gap-2">
            <ReactCountryFlag countryCode="ES" svg style={{ width: '1.5em', height: '1.5em' }} />
            Español
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
