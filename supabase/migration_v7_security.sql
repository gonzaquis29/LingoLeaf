-- Ejecutar una vez en Supabase → SQL Editor. Cierra dos permisos demasiado abiertos.

-- 1) Un usuario solo puede crear o editar textos propios de tipo 'user': nunca "oficiales".
drop policy if exists "Users can insert own texts" on texts;
create policy "Users can insert own texts" on texts
  for insert with check (auth.uid() = owner_id and source_type = 'user');
drop policy if exists "Users can update own texts" on texts;
create policy "Users can update own texts" on texts
  for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id and source_type = 'user');

-- 2) Cada usuario solo puede subir o cambiar portadas dentro de su propia carpeta.
drop policy if exists "Authenticated users can upload text covers" on storage.objects;
create policy "Authenticated users can upload text covers" on storage.objects
  for insert to authenticated with check (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Authenticated users can update text covers" on storage.objects;
create policy "Authenticated users can update text covers" on storage.objects
  for update to authenticated using (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);
