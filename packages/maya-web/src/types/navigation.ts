export type ViewMode = 
  | 'calculator' 
  | 'advanced' 
  | 'chart' 
  | 'ai' 
  | 'profile' 
  | 'sync' 
  | 'compatibility' 
  | 'dreamspell';

export interface NavigationItem {
  id: string;
  name: string;
  icon: React.ElementType;
  shortName?: string;
  warning?: boolean;
}
