import { FunctionComponent } from "react";

export interface StructuredDataProps {
  jsonLd?: Record<string, unknown> | null;
}

const StructuredData: FunctionComponent<StructuredDataProps> = ({ jsonLd }) => {
  if (!jsonLd) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

StructuredData.displayName = "Atomic.StructuredData";

export default StructuredData;
