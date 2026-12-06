"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

type Me = { id: string; name: string; email: string; role: string };

// TEMPORARY: proves the browser → Express → JWT check works end to end.
export function ApiCheck() {
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const data = await apiFetch<Me>("/users/me");
      setMe(data);
      toast.success("The server verified your token");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 space-y-4">
      <Button onClick={handleClick} disabled={loading} className="rounded-full">
        {loading ? "Checking…" : "Test secure API"}
      </Button>
      {me && (
        <pre className="overflow-x-auto rounded-2xl bg-primary/5 p-4 text-sm ring-1 ring-primary/15">
          {JSON.stringify(me, null, 2)}
        </pre>
      )}
    </div>
  );
}
