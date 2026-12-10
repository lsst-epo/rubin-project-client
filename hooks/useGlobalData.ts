"use client";

import { useContext } from "react";
import GlobalDataContext from "@/contexts/GlobalData";

export default function useGlobalData() {
  const context = useContext(GlobalDataContext);
  return context;
}
