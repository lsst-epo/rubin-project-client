import { Source_Sans_3 as SourceSans3 } from "next/font/google";

export const sourceSans = SourceSans3({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-source-sans",
  display: "swap",
});

export default sourceSans;
