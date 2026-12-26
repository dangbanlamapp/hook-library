"use client";

import dynamic from "next/dynamic";

// Loaded on its own, so only a browser that shows drafts downloads the preview code.
export default dynamic(() => import("./DraftPreview"), { ssr: false });
