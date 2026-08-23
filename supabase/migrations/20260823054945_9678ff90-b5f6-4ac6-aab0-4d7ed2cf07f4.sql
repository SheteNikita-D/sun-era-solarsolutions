CREATE POLICY project_images_read ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'project-images');

CREATE POLICY project_images_admin_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND public.is_admin(auth.uid()));

CREATE POLICY project_images_admin_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'project-images' AND public.is_admin(auth.uid()))
  WITH CHECK (bucket_id = 'project-images' AND public.is_admin(auth.uid()));

CREATE POLICY project_images_admin_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'project-images' AND public.is_admin(auth.uid()));
