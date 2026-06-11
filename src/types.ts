export interface Scenario {
  id: string;
  name: string;
  raw: string;
  polished: string;
  duration: string;
  iconName: string;
  category: 'business' | 'creative' | 'technical' | 'casual';
}

export interface SecurityMetric {
  feature: string;
  flowZero: {
    status: 'secure' | 'warning' | 'info';
    text: string;
    description: string;
  };
  cloudCompetitor: {
    status: 'secure' | 'warning' | 'danger';
    text: string;
    description: string;
  };
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'privacy' | 'technology' | 'licensing' | 'hardware';
}

export interface BenchmarkData {
  device: string;
  latencyMs: number;
  type: 'local' | 'cloud';
  efficiency: number; // calculated battery consumption or score
}
