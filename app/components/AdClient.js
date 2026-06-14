"use client";

import { useEffect, useState } from "react";
import AdBanner from "./AdBanner";

export default function AdClient() {
  const [isPremium, setIsPremium] = useState(null);

  useEffect(() => {
    function handle() {
      setIsPremium(localStorage.getItem("premium") === "true");
    }

    // read once on mount
    handle();

    // listen for programmatic changes in this tab
    window.addEventListener("premiumChanged", handle);
    return () => window.removeEventListener("premiumChanged", handle);
  }, []);

  // don't render anything until we know the state (avoids flicker)
  if (isPremium === null) return null;

  // if premium, don't render the ads at all
  if (isPremium) return null;

  return <AdBanner />;
}
