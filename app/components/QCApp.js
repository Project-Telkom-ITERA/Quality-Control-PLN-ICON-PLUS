"use client";

import { useEffect, useRef } from "react";
import qcMarkup from "./qc-markup";
import qcLegacyLogic from "./qc-legacy-logic";

// Komponen ini memindahkan tampilan & perilaku dari file HTML sumber
// (FIX_QC.html) apa adanya ke dalam Next.js, supaya perilakunya identik
// sebelum kita mulai sambungkan ke database (langkah berikutnya).
export default function QCApp() {
  const hasRun = useRef(false);

  useEffect(() => {
    // Cegah script jalan dua kali (React Strict Mode di dev menjalankan
    // effect 2x).
    if (hasRun.current) return;
    hasRun.current = true;

    const scriptEl = document.createElement("script");
    scriptEl.id = "qc-legacy-script";
    scriptEl.text = qcLegacyLogic;
    document.body.appendChild(scriptEl);

    return () => {
      const existing = document.getElementById("qc-legacy-script");
      if (existing) existing.remove();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: qcMarkup }} />;
}
