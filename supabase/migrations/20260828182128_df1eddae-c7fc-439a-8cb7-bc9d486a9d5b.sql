ALTER TABLE public.faq
  ADD COLUMN IF NOT EXISTS question_mr text,
  ADD COLUMN IF NOT EXISTS answer_mr text;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS details text;