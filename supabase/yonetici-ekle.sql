-- Yönetici olacak e-postayı (Supabase'de Authentication > Users'a eklediğin) aşağıya küçük harfle yaz, sonra Run'a bas.
insert into public.yonetici (eposta) values ('BURAYA-EPOSTAN@ornek.com') on conflict do nothing;
