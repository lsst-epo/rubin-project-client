"use client";

import { FunctionComponent } from "react";
import ErrorPageTemplate from "@/components/templates/ErrorPage";

interface ErrorProps {
  error: Error & { digest?: string };
}

const GlobalError: FunctionComponent<ErrorProps> = ({ error }) => {
  return (
    <ErrorPageTemplate
      data={{
        id: "500",
        title: "Something went wrong",
        text: `<p>${error.message || "An unexpected error occurred."}</p>`,
      }}
    />
  );
};

export default GlobalError;
