#!/bin/bash
echo "🔹 Installing state & API stack..."

# State management
npm install zustand

# Server state
npm install @tanstack/react-query

# Create store folders
mkdir -p store
mkdir -p features/chat/{api,model}

# HTTP wrapper
cat <<EOF > shared/services/http.ts
export async function http<T>(
  input: RequestInfo,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(input, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    }
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "API Error");
  }

  return res.json();
}
EOF

# React Query provider
cat <<EOF > app/providers.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
EOF

echo "✅ State & API layer ready"
