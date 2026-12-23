"use client";

import { useEffect, useState } from "react";
import { detectCountry } from "@/lib/country";

// Returns { code, name, dial, popular } once the browser has been checked, or null before that (and on the server).
export function useCountry() {
  const [country, setCountry] = useState(null);
  useEffect(() => setCountry(detectCountry()), []);
  return country;
}
