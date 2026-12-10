import type { InternalLink } from "./link";

export interface RootPage {
  header: string;
  pageEntry: InternalLink[];
}

export default RootPage;
