"use client";

import { useEffect } from "react";
import AOS from "aos";

const AosInit = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return null;
};

export default AosInit;
