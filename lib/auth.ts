import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getSignedInUser() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return { supabase, user: null };
  return { supabase, user };
}

export async function getAdminUser() {
  const { supabase, user } = await getSignedInUser();
  if (!user) return { supabase, user: null, isAdmin: false };
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  return { supabase, user, isAdmin: data?.role === "admin" };
}
