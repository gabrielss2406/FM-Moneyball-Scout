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
  const tolgee = useTolgee(['language']);
  const { language, setLanguage } = useLanguageStore();

  const changeLanguage = async (lang: string) => {
    console.log('🔄 Changing language to:', lang);
    
    try {
      // ✅ PRIMEIRO: Muda no Tolgee (carrega traduções)
      await tolgee.changeLanguage(lang);
      console.log('✅ Tolgee updated');
      
      // ✅ DEPOIS: Atualiza store e localStorage
      setLanguage(lang);
      console.log('✅ Store updated');
    } catch (error) {
      console.error('❌ Failed to change language:', error);
    }
  };

  return (
    <Select 
      onValueChange={changeLanguage} 
      value={language} // ✅ Use 'value' não 'defaultValue'
    >
      <SelectTrigger className="w-[160px]">
        <SelectValue placeholder="Idioma" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pt-BR">
          <div className="flex items-center gap-2">
            <ReactCountryFlag 
              countryCode="BR" 
              svg 
              style={{ width: '1.5em', height: '1.5em' }} 
            />
            Português-BR
          </div>
        </SelectItem>
        <SelectItem value="en-US">
          <div className="flex items-center gap-2">
            <ReactCountryFlag 
              countryCode="US" 
              svg 
              style={{ width: '1.5em', height: '1.5em' }} 
            />
            English
          </div>
        </SelectItem>
        <SelectItem value="es-ES">
          <div className="flex items-center gap-2">
            <ReactCountryFlag 
              countryCode="ES" 
              svg 
              style={{ width: '1.5em', height: '1.5em' }} 
            />
            Español
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}