export enum TargetGroup {
  KLEUTER = 'Kleuteronderwijs',
  GRAAD_1 = '1e Graad',
  GRAAD_2 = '2e Graad',
  GRAAD_3 = '3e Graad',
  LEERKRACHTEN = 'Leerkrachten (Opleiding)'
}

export interface Workshop {
  id: string;
  title: string;
  description: string; // Korte omschrijving
  image: string;
  targetGroups: TargetGroup[];
  duration: string; 
  tags: string[];
  
  // Nieuwe velden
  program: string; // Het verloop van de workshop
  objectives: string[]; // Lijst met doelstellingen
}

export type PageView = 'HOME' | 'WORKSHOPS' | 'WORKSHOP_DETAIL' | 'CONTACT' | 'ADMIN';