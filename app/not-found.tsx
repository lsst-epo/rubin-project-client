import { FunctionComponent } from "react";
import ErrorPageTemplate from "@/components/templates/ErrorPage";

const NotFoundPage: FunctionComponent = () => {
  return (
    <ErrorPageTemplate
      data={{
        id: "404",
        title: "Page not found",
        text: "<p>The page you're looking for was not found.</p>",
      }}
    />
  );
};

export default NotFoundPage;
