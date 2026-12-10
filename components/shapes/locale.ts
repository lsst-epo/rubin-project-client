export interface Localized {
  uri: string;
  language: string;
}

export interface LocaleInfo {
  locale: string;
  language: string;
  localized: Localized[];
}

export default LocaleInfo;
