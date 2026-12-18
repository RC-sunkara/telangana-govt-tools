alter table public.employee_profiles
  add column if not exists date_of_birth date;

alter table public.employee_profiles
  alter column plan_tier set default 'FOUNDING_FREE_3YR',
  alter column free_access_until set default (now() + interval '3 years');

update public.employee_profiles
set
  plan_tier = 'FOUNDING_FREE_3YR',
  free_access_until = now() + interval '3 years';
