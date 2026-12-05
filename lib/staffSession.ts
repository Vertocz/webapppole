// lib/staffSession.ts
// La fiche staff est copiée dans localStorage à la connexion et n'était jamais
// relue : un changement fait ensuite en base (ex. passage sur les deux pôles)
// restait invisible tant que la personne ne se déconnectait pas.
// On relit donc les champs d'accès à chaque ouverture ; hors ligne, on garde
// la copie locale.

import { supabase } from "@/lib/supabase";
import { updateSessionUser } from "@/lib/session";
import type { Staff } from "@/types";

const CHAMPS = "masculin, feminin, bilan_hebdo, bilan_mental";

export async function rafraichirStaff(u: Staff): Promise<Staff> {
  try {
    const { data, error } = await supabase
      .from("staff")
      .select(CHAMPS)
      .eq("id", u.id)
      .maybeSingle();
    if (error || !data) return u;
    updateSessionUser(data as Record<string, unknown>);
    return { ...u, ...data } as Staff;
  } catch {
    return u;
  }
}
