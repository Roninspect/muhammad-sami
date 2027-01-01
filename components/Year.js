'use client';

import { useEffect, useState } from 'react';

/** The page is built once, so the year is corrected in the browser. */
export default function Year() {
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
