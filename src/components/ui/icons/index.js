import LucideMuiWrapper from './LucideMuiWrapper';

// 1. Importação de todos os ícones Lucide
import { 
  Home, 
  Search, 
  Settings,
  Mail,
  User,
  Zap,
  Plus 
} from 'lucide-react'; 

// 2. Versões compatíveis com MUI
// Padrão de nomenclatura claro (ex: IconeHome)
export const IconHome = LucideMuiWrapper(Home);
export const IconSearch = LucideMuiWrapper(Search);
export const IconSettings = LucideMuiWrapper(Settings);
export const IconMail = LucideMuiWrapper(Mail);
export const IconUser = LucideMuiWrapper(User);
export const IconZap = LucideMuiWrapper(Zap);
export const IconPlus = LucideMuiWrapper(Plus);
