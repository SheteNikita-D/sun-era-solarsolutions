import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

export type AdminState = {
  loading: boolean;
  email: string | null;
  isAdmin: boolean;
};

/**
 * Confirms the signed-in user is listed in the admins table.
 * The check runs against the database (RLS-protected), never local storage.
 */
export function useAdmin(): AdminState {
  const [state, setState] = useState<AdminState>({
    loading: true,
    email: null,
    isAdmin: false,
  });

  useEffect(() => {
    let active = true;
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) {
        if (active) setState({ loading: false, email: null, isAdmin: false });
        return;
      }
      const { data } = await supabase
        .from("admins")
        .select("id,email,role")
        .eq("id", user.id)
        .maybeSingle();
      if (active) {
        setState({
          loading: false,
          email: user.email ?? null,
          isAdmin: !!data,
        });
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return state;
}

export const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export const formatINR = (n: number) => INR.format(Number.isFinite(n) ? n : 0);

export const formatDate = (value: string | null | undefined) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

export const formatDateTime = (value: string | null | undefined) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";
