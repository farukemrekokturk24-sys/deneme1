export interface AnalysisInput {
  companyName: string;
  website?: string;
  sector: string;
  location: string;
  services: string;
  targetAudience: string;
  knownCompetitors?: string;
  placesApiKey: string;
  geminiApiKey: string;
  metaToken?: string;
}

export interface UIProps {
  className?: string;
  children?: React.ReactNode;
}