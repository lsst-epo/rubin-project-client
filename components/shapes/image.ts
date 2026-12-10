export interface Image {
  id?: string;
  url: string;
  width: number;
  height: number;
  altText?: string | null;
  title?: string | null;
}

export default Image;
