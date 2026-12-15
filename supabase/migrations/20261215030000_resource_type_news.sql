-- Allow a "News outlet" resource type (e.g. independent psychedelics journalism).
alter table public.resources drop constraint if exists resources_resource_type_check;
alter table public.resources add constraint resources_resource_type_check
  check (resource_type = any (array['study','report','guide','policy','video','news','other']));
