DROP POLICY IF EXISTS settings_public_read ON public.site_settings;
DROP POLICY IF EXISTS settings_admin_write ON public.site_settings;

CREATE POLICY settings_public_read
  ON public.site_settings
  FOR SELECT
  TO anon
  USING (key IN ('business_name', 'phone', 'phone_display', 'whatsapp', 'email', 'address', 'proposal_3kw_pricing'));

CREATE POLICY settings_authenticated_read
  ON public.site_settings
  FOR SELECT
  TO authenticated
  USING (
    (SELECT public.is_admin((SELECT auth.uid())))
    OR key IN ('business_name', 'phone', 'phone_display', 'whatsapp', 'email', 'address', 'proposal_3kw_pricing')
  );

CREATE POLICY settings_admin_insert
  ON public.site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT public.is_admin((SELECT auth.uid()))));

CREATE POLICY settings_admin_update
  ON public.site_settings
  FOR UPDATE
  TO authenticated
  USING ((SELECT public.is_admin((SELECT auth.uid()))))
  WITH CHECK ((SELECT public.is_admin((SELECT auth.uid()))));

CREATE POLICY settings_admin_delete
  ON public.site_settings
  FOR DELETE
  TO authenticated
  USING ((SELECT public.is_admin((SELECT auth.uid()))));

DROP POLICY IF EXISTS project_images_read ON storage.objects;
CREATE POLICY project_images_owner_read
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'project-images' AND owner_id = (SELECT auth.uid()::text));