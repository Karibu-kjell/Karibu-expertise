
export interface Material {
  id: string;
  name: string;
  category: 'Structural' | 'Finishing' | 'Fittings' | 'Raw';
  quantity: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  imageUrl?: string;
}

export interface ReuseIdea {
  title: string;
  description: string;
  difficulty: 'Low' | 'Medium' | 'High';
  estimatedCostSaving: string;
  benefit: string;
}

export interface SiteAnalysis {
  projectTitle: string;
  reuseInSitu: string;
  volumeMaintained: string;
  reuseExSitu: string;
  co2Reduction: string;
  wasteCostReduction: string;
  ideas: ReuseIdea[];
}
