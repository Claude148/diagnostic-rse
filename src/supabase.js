import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ntwwnacxldnzxwtfxvzf.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50d3duYWN4bGRuenh3dGZ4dnpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNjAzNDQsImV4cCI6MjA5NDczNjM0NH0.u66qn2h9HsuclzmnbY8REiUq2bHQ4ON8l1FscgbirwQ";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function loadDiagnostic(userId) {
  const { data, error } = await supabase
    .from("diagnostics")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveDiagnostic(userId, email, orgName, scores, sector, modules) {
  const row = {
    user_id: userId,
    email,
    org_name: orgName,
    scores,
    updated_at: new Date().toISOString(),
  };
  if (sector !== undefined) row.sector = sector;
  if (modules !== undefined) row.modules = modules;
  const { data, error } = await supabase
    .from("diagnostics")
    .upsert(row, { onConflict: "user_id" })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function loadSectorBenchmark(sector) {
  if (!sector) return null;
  const { data, error } = await supabase.rpc("get_sector_benchmark", {
    p_sector: sector,
  });
  if (error) throw error;
  return data;
}

export async function getSectorCount(sector) {
  if (!sector) return 0;
  const { data, error } = await supabase.rpc("get_sector_count", {
    p_sector: sector,
  });
  if (error) throw error;
  return data || 0;
}
