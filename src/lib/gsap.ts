"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Registered once and imported everywhere, so no component re-registers. */
export { gsap, ScrollTrigger, useGSAP };
