import type * as React from "react";

export interface ExampleMeta {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  features: string[];
  code: string;
  component: React.FC;
}
