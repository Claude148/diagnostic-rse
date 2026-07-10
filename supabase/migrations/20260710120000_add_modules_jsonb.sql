-- Phase 0 — État étendu de la démarche RSE (matérialité, parties prenantes, actions)
-- Colonne non destructive : le diagnostic existant (scores, sector) reste inchangé.
alter table public.diagnostics
  add column if not exists modules jsonb not null default '{}'::jsonb;

comment on column public.diagnostics.modules is
  'État des modules complémentaires au diagnostic : { materiality:[], stakeholders:[], actions:[] }';
