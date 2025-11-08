export interface Step {
  name: string;
  result: Record<string, string | undefined>;
}

export interface ChatOutput {
  question: string;
  steps: Step[];
  result: {
    answer: string;
    tools_used: string[];
  };
}
