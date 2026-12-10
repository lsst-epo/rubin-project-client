import { FunctionComponent } from "react";
import type { ContentBlockData } from "@/components/shapes";
import TextContentBlock from "@/components/molecules/TextContentBlock";

export interface ContentBlockFactoryProps {
  type: string;
  data: ContentBlockData;
  pageId: string;
}

const blockMap: Record<
  string,
  FunctionComponent<{ text?: string; pageId?: string }>
> = {
  text: TextContentBlock,
};

const ContentBlockFactory: FunctionComponent<ContentBlockFactoryProps> = ({
  type,
  data,
  pageId,
}) => {
  const Block = blockMap[type];
  if (!Block) return null;
  return <Block {...data} pageId={pageId} />;
};

ContentBlockFactory.displayName = "Molecule.ContentBlockFactory";

export default ContentBlockFactory;
