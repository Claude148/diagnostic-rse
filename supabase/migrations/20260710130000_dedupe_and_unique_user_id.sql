-- Correctif d'intégrité (préexistant) : diagnostics.user_id n'avait pas de
-- contrainte unique, alors que l'app fait upsert(on_conflict=user_id).
-- Conséquences observées : lignes en doublon, flood de 409 sur l'upsert,
-- et loadDiagnostic (.maybeSingle) en erreur quand un user_id avait 2 lignes.

-- 1) Dé-doublonnage : conserve la ligne la plus récente par user_id.
delete from public.diagnostics d
using public.diagnostics keep
where d.user_id = keep.user_id
  and (
    d.updated_at < keep.updated_at
    or (d.updated_at = keep.updated_at and d.id < keep.id)
  );

-- 2) Purge des lignes orphelines sans utilisateur.
delete from public.diagnostics where user_id is null;

-- 3) Contrainte d'unicité qui rend l'upsert on_conflict=user_id fiable.
alter table public.diagnostics
  add constraint diagnostics_user_id_key unique (user_id);
