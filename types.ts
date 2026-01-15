
export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  pricePerSqm: number;
  features: string[];
}

export interface CalculationResult {
  totalPrice: number;
  estimatedHours: number;
  equipmentUsed: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
