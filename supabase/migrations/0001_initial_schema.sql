-- KuestoSchool foundation schema. Apply in Supabase SQL Editor.
create extension if not exists pgcrypto;

create type public.app_role as enum ('student','teacher','class_leader','parent','school_admin','admin','developer');
create type public.content_status as enum ('draft','published','archived');

create table public.schools (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 code text not null unique,
 timezone text not null default 'Asia/Tashkent',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table public.academic_years (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id) on delete cascade,
 name text not null,
 starts_on date not null,
 ends_on date not null,
 is_current boolean not null default false,
 created_at timestamptz not null default now(),
 check (ends_on > starts_on),
 unique(school_id,name)
);

create table public.classes (
 id uuid primary key default gen_random_uuid(),
 school_id uuid not null references public.schools(id) on delete cascade,
 academic_year_id uuid references public.academic_years(id) on delete set null,
 grade smallint not null check(grade between 1 and 11),
 section text not null,
 title text generated always as (grade::text || '-' || section) stored,
 created_at timestamptz not null default now(),
 unique(school_id,academic_year_id,grade,section)
);

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 school_id uuid references public.schools(id) on delete set null,
 class_id uuid references public.classes(id) on delete set null,
 full_name text not null default '',
 username text unique,
 avatar_url text,
 bio text,
 total_xp bigint not null default 0 check(total_xp >= 0),
 level integer not null default 1 check(level >= 1),
 is_active boolean not null default true,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table public.user_roles (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 role public.app_role not null default 'student',
 school_id uuid references public.schools(id) on delete cascade,
 assigned_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now()
);
create unique index user_roles_unique_scope on public.user_roles(user_id,role,coalesce(school_id,'00000000-0000-0000-0000-000000000000'::uuid));

create table public.parent_student_links (
 id uuid primary key default gen_random_uuid(),
 parent_id uuid not null references auth.users(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 verified_at timestamptz,
 created_at timestamptz not null default now(),
 unique(parent_id,student_id),
 check(parent_id <> student_id)
);

create table public.subjects (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 name text not null,
 code text,
 created_at timestamptz not null default now()
);

create table public.class_subjects (
 id uuid primary key default gen_random_uuid(),
 class_id uuid not null references public.classes(id) on delete cascade,
 subject_id uuid not null references public.subjects(id) on delete cascade,
 teacher_id uuid references auth.users(id) on delete set null,
 unique(class_id,subject_id)
);

create table public.tests (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 class_id uuid references public.classes(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete set null,
 created_by uuid not null references auth.users(id) on delete restrict,
 title text not null,
 description text,
 duration_seconds integer check(duration_seconds > 0),
 max_attempts integer not null default 1 check(max_attempts > 0),
 status public.content_status not null default 'draft',
 starts_at timestamptz,
 ends_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table public.questions (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete set null,
 created_by uuid not null references auth.users(id) on delete restrict,
 prompt text not null,
 explanation text,
 question_type text not null default 'single_choice' check(question_type in ('single_choice','multiple_choice','true_false','short_text','numeric')),
 difficulty smallint not null default 1 check(difficulty between 1 and 5),
 status public.content_status not null default 'draft',
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);

create table public.question_options (
 id uuid primary key default gen_random_uuid(),
 question_id uuid not null references public.questions(id) on delete cascade,
 option_text text not null,
 sort_order smallint not null default 0
);

create table public.question_answers (
 question_id uuid primary key references public.questions(id) on delete cascade,
 answer_key text not null,
 updated_at timestamptz not null default now()
);
comment on table public.question_answers is 'Private answer key. Never select from client-facing queries; use trusted server-side grading only.';

create table public.test_questions (
 test_id uuid not null references public.tests(id) on delete cascade,
 question_id uuid not null references public.questions(id) on delete restrict,
 points numeric(8,2) not null default 1 check(points > 0),
 sort_order integer not null default 0,
 primary key(test_id,question_id)
);

create table public.test_attempts (
 id uuid primary key default gen_random_uuid(),
 test_id uuid not null references public.tests(id) on delete restrict,
 student_id uuid not null references auth.users(id) on delete cascade,
 started_at timestamptz not null default now(),
 submitted_at timestamptz,
 score numeric(10,2),
 max_score numeric(10,2),
 status text not null default 'in_progress' check(status in ('in_progress','submitted','graded','expired')),
 created_at timestamptz not null default now()
);

create table public.attempt_answers (
 id uuid primary key default gen_random_uuid(),
 attempt_id uuid not null references public.test_attempts(id) on delete cascade,
 question_id uuid not null references public.questions(id) on delete restrict,
 answer_text text,
 selected_option_ids uuid[] not null default '{}',
 is_correct boolean,
 points_awarded numeric(8,2),
 unique(attempt_id,question_id)
);

create table public.xp_transactions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 amount integer not null check(amount > 0),
 reason text not null,
 source_type text not null,
 source_id uuid,
 idempotency_key text not null unique,
 created_at timestamptz not null default now()
);

create table public.achievements (
 id uuid primary key default gen_random_uuid(),
 code text not null unique,
 title text not null,
 description text,
 icon_key text,
 xp_reward integer not null default 0 check(xp_reward >= 0)
);

create table public.user_achievements (
 user_id uuid not null references auth.users(id) on delete cascade,
 achievement_id uuid not null references public.achievements(id) on delete cascade,
 earned_at timestamptz not null default now(),
 primary key(user_id,achievement_id)
);

create table public.assignments (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 class_id uuid references public.classes(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete set null,
 teacher_id uuid not null references auth.users(id) on delete restrict,
 title text not null,
 description text,
 due_at timestamptz,
 max_score numeric(8,2),
 status public.content_status not null default 'draft',
 created_at timestamptz not null default now()
);

create table public.submissions (
 id uuid primary key default gen_random_uuid(),
 assignment_id uuid not null references public.assignments(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 answer_text text,
 file_path text,
 submitted_at timestamptz not null default now(),
 score numeric(8,2),
 teacher_feedback text,
 status text not null default 'submitted' check(status in ('submitted','reviewing','revision_requested','graded')),
 unique(assignment_id,student_id)
);

create table public.resources (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete set null,
 uploaded_by uuid not null references auth.users(id) on delete restrict,
 title text not null,
 description text,
 storage_path text not null,
 mime_type text not null,
 size_bytes bigint not null check(size_bytes > 0),
 status public.content_status not null default 'draft',
 created_at timestamptz not null default now()
);

create table public.competitions (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 title text not null,
 description text,
 rules text not null,
 starts_at timestamptz not null,
 ends_at timestamptz not null,
 status public.content_status not null default 'draft',
 created_by uuid not null references auth.users(id) on delete restrict,
 created_at timestamptz not null default now(),
 check(ends_at > starts_at)
);

create table public.competition_participants (
 competition_id uuid not null references public.competitions(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 joined_at timestamptz not null default now(),
 primary key(competition_id,user_id)
);

create table public.competition_scores (
 id uuid primary key default gen_random_uuid(),
 competition_id uuid not null references public.competitions(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 points numeric(10,2) not null default 0,
 verified_by uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now()
);

create table public.notifications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 title text not null,
 body text not null,
 href text,
 read_at timestamptz,
 created_at timestamptz not null default now()
);

create table public.announcements (
 id uuid primary key default gen_random_uuid(),
 school_id uuid references public.schools(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete restrict,
 title text not null,
 body text not null,
 audience text not null default 'school',
 status public.content_status not null default 'draft',
 published_at timestamptz,
 created_at timestamptz not null default now()
);

create table public.user_settings (
 user_id uuid primary key references auth.users(id) on delete cascade,
 language text not null default 'uz' check(language in ('uz','ru','en','kk','ky','tg','tr')),
 theme text not null default 'system' check(theme in ('light','dark','system')),
 dashboard_layout jsonb not null default '{}'::jsonb,
 notification_preferences jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);

create table public.audit_logs (
 id uuid primary key default gen_random_uuid(),
 actor_id uuid references auth.users(id) on delete set null,
 school_id uuid references public.schools(id) on delete set null,
 action text not null,
 resource_type text not null,
 resource_id uuid,
 reason text,
 metadata jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);

create table public.feature_flags (
 key text primary key,
 enabled boolean not null default false,
 description text,
 updated_by uuid references auth.users(id) on delete set null,
 updated_at timestamptz not null default now()
);

create index idx_profiles_school_class on public.profiles(school_id,class_id);
create index idx_tests_class_status on public.tests(class_id,status);
create index idx_attempts_student on public.test_attempts(student_id,created_at desc);
create index idx_xp_user_created on public.xp_transactions(user_id,created_at desc);
create index idx_notifications_user on public.notifications(user_id,created_at desc);
create index idx_resources_school_status on public.resources(school_id,status);

-- Shared helpers. Security definer avoids recursive RLS checks; search_path is pinned.
create or replace function public.has_role(target_role public.app_role, target_school uuid default null)
returns boolean language sql stable security definer set search_path=public
as $$
 select exists(select 1 from public.user_roles ur where ur.user_id=auth.uid()
 and ur.role=target_role and (target_school is null or ur.school_id=target_school))
$$;

create or replace function public.current_school_id()
returns uuid language sql stable security definer set search_path=public
as $$
 select school_id from public.profiles where id=auth.uid()
$$;

-- Profile creation is safe and never trusts a role sent from the browser.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$
begin
 insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''));
 insert into public.user_roles(user_id,role) values(new.id,'student');
 insert into public.user_settings(user_id) values(new.id);
 return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.schools enable row level security;
alter table public.academic_years enable row level security;
alter table public.classes enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.parent_student_links enable row level security;
alter table public.subjects enable row level security;
alter table public.class_subjects enable row level security;
alter table public.tests enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;
alter table public.question_answers enable row level security;
alter table public.test_questions enable row level security;
alter table public.test_attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.resources enable row level security;
alter table public.competitions enable row level security;
alter table public.competition_participants enable row level security;
alter table public.competition_scores enable row level security;
alter table public.notifications enable row level security;
alter table public.announcements enable row level security;
alter table public.user_settings enable row level security;
alter table public.audit_logs enable row level security;
alter table public.feature_flags enable row level security;

create policy "school members can view their school" on public.schools for select to authenticated
using(id=public.current_school_id() or public.has_role('developer'));
create policy "school admins manage school" on public.schools for all to authenticated
using(public.has_role('school_admin',id) or public.has_role('developer'))
with check(public.has_role('school_admin',id) or public.has_role('developer'));

create policy "members view academic years" on public.academic_years for select to authenticated
using(school_id=public.current_school_id());
create policy "admins manage academic years" on public.academic_years for all to authenticated
using(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'))
with check(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "members view classes" on public.classes for select to authenticated
using(school_id=public.current_school_id());
create policy "admins manage classes" on public.classes for all to authenticated
using(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'))
with check(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "view own profile or school authorized" on public.profiles for select to authenticated
using(id=auth.uid() or (school_id=public.current_school_id() and (public.has_role('teacher',school_id) or public.has_role('class_leader',school_id) or public.has_role('school_admin',school_id) or public.has_role('admin',school_id))) or public.has_role('developer'));
create policy "update own profile" on public.profiles for update to authenticated
using(id=auth.uid()) with check(id=auth.uid());
create policy "admins update school profiles" on public.profiles for update to authenticated
using(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'))
with check(public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "view own roles" on public.user_roles for select to authenticated
using(user_id=auth.uid() or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));
-- No client-side role assignment policy. Trusted administrative process only.

create policy "parent links visible to linked parties" on public.parent_student_links for select to authenticated
using(parent_id=auth.uid() or student_id=auth.uid() or public.has_role('school_admin') or public.has_role('developer'));

create policy "view subjects in school" on public.subjects for select to authenticated
using(school_id is null or school_id=public.current_school_id());
create policy "teachers admins manage subjects" on public.subjects for all to authenticated
using(public.has_role('teacher',school_id) or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'))
with check(public.has_role('teacher',school_id) or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "view assigned class subjects" on public.class_subjects for select to authenticated
using(class_id in(select id from public.classes where school_id=public.current_school_id()));
create policy "school admins manage class subjects" on public.class_subjects for all to authenticated
using(exists(select 1 from public.classes c where c.id=class_id and (public.has_role('school_admin',c.school_id) or public.has_role('admin',c.school_id) or public.has_role('developer'))))
with check(exists(select 1 from public.classes c where c.id=class_id and (public.has_role('school_admin',c.school_id) or public.has_role('admin',c.school_id) or public.has_role('developer'))));

create policy "published tests visible to school" on public.tests for select to authenticated
using((status='published' and (school_id is null or school_id=public.current_school_id())) or created_by=auth.uid() or public.has_role('teacher',school_id) or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "teachers manage tests" on public.tests for all to authenticated
using(created_by=auth.uid() or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'))
with check(created_by=auth.uid() or public.has_role('school_admin',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "published questions visible" on public.questions for select to authenticated
using(status='published' or created_by=auth.uid() or public.has_role('teacher',school_id) or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "question authors manage" on public.questions for all to authenticated
using(created_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'))
with check(created_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "options visible with question" on public.question_options for select to authenticated
using(exists(select 1 from public.questions q where q.id=question_id and (q.status='published' or q.created_by=auth.uid() or public.has_role('teacher',q.school_id) or public.has_role('admin',q.school_id) or public.has_role('developer'))));
create policy "question authors manage options" on public.question_options for all to authenticated
using(exists(select 1 from public.questions q where q.id=question_id and (q.created_by=auth.uid() or public.has_role('admin',q.school_id) or public.has_role('developer'))))
with check(exists(select 1 from public.questions q where q.id=question_id and (q.created_by=auth.uid() or public.has_role('admin',q.school_id) or public.has_role('developer'))));
-- Answer keys intentionally have no client policies. Grade via trusted server function/service.

create policy "test question mapping visible for accessible tests" on public.test_questions for select to authenticated
using(exists(select 1 from public.tests t where t.id=test_id and (t.status='published' or t.created_by=auth.uid() or public.has_role('teacher',t.school_id) or public.has_role('admin',t.school_id) or public.has_role('developer'))));
create policy "test creators manage mapping" on public.test_questions for all to authenticated
using(exists(select 1 from public.tests t where t.id=test_id and (t.created_by=auth.uid() or public.has_role('admin',t.school_id) or public.has_role('developer'))))
with check(exists(select 1 from public.tests t where t.id=test_id and (t.created_by=auth.uid() or public.has_role('admin',t.school_id) or public.has_role('developer'))));

create policy "students view own attempts" on public.test_attempts for select to authenticated
using(student_id=auth.uid() or public.has_role('teacher') or public.has_role('admin') or public.has_role('developer'));
create policy "students create own attempts" on public.test_attempts for insert to authenticated
with check(student_id=auth.uid());
create policy "students update own in progress attempts" on public.test_attempts for update to authenticated
using(student_id=auth.uid() and status='in_progress') with check(student_id=auth.uid());

create policy "view own attempt answers" on public.attempt_answers for select to authenticated
using(exists(select 1 from public.test_attempts a where a.id=attempt_id and (a.student_id=auth.uid() or public.has_role('teacher') or public.has_role('admin') or public.has_role('developer'))));
create policy "write own attempt answers" on public.attempt_answers for insert to authenticated
with check(exists(select 1 from public.test_attempts a where a.id=attempt_id and a.student_id=auth.uid() and a.status='in_progress'));

create policy "view own xp" on public.xp_transactions for select to authenticated using(user_id=auth.uid() or public.has_role('admin') or public.has_role('developer'));
-- XP writes are server-only; no insert/update/delete policies for clients.

create policy "achievements readable" on public.achievements for select to authenticated using(true);
create policy "view earned achievements" on public.user_achievements for select to authenticated
using(user_id=auth.uid() or public.has_role('teacher') or public.has_role('admin') or public.has_role('developer'));

create policy "view assignments for class" on public.assignments for select to authenticated
using(teacher_id=auth.uid() or class_id=(select class_id from public.profiles where id=auth.uid()) or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "teachers manage assignments" on public.assignments for all to authenticated
using(teacher_id=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'))
with check(teacher_id=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "view own or teacher submissions" on public.submissions for select to authenticated
using(student_id=auth.uid() or exists(select 1 from public.assignments a where a.id=assignment_id and (a.teacher_id=auth.uid() or public.has_role('admin',a.school_id) or public.has_role('developer'))));
create policy "students submit own work" on public.submissions for insert to authenticated with check(student_id=auth.uid());
create policy "student edit own submission" on public.submissions for update to authenticated
using(student_id=auth.uid() and status='submitted') with check(student_id=auth.uid());

create policy "view published resources" on public.resources for select to authenticated
using(status='published' and (school_id is null or school_id=public.current_school_id()) or uploaded_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "teachers manage resources" on public.resources for all to authenticated
using(uploaded_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'))
with check(uploaded_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));

create policy "view published competitions" on public.competitions for select to authenticated
using(status='published' and (school_id is null or school_id=public.current_school_id()) or created_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "admins manage competitions" on public.competitions for all to authenticated
using(created_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'))
with check(created_by=auth.uid() or public.has_role('admin',school_id) or public.has_role('developer'));
create policy "view competition participants" on public.competition_participants for select to authenticated using(true);
create policy "join competition as self" on public.competition_participants for insert to authenticated with check(user_id=auth.uid());
create policy "view competition scores" on public.competition_scores for select to authenticated using(true);
-- Score writes must be performed by a trusted server/admin workflow.

create policy "view own notifications" on public.notifications for select to authenticated using(user_id=auth.uid());
create policy "update own notifications" on public.notifications for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());

create policy "view school announcements" on public.announcements for select to authenticated
using(status='published' and (school_id is null or school_id=public.current_school_id()));
create policy "authorized staff manage announcements" on public.announcements for all to authenticated
using(author_id=auth.uid() or public.has_role('admin',school_id) or public.has_role('school_admin',school_id) or public.has_role('developer'))
with check(author_id=auth.uid() or public.has_role('admin',school_id) or public.has_role('school_admin',school_id) or public.has_role('developer'));

create policy "manage own settings" on public.user_settings for all to authenticated
using(user_id=auth.uid()) with check(user_id=auth.uid());

create policy "audit visible to authorized admins" on public.audit_logs for select to authenticated
using(public.has_role('admin',school_id) or public.has_role('school_admin',school_id) or public.has_role('developer'));
-- No client write policies for audit logs.
create policy "developer reads feature flags" on public.feature_flags for select to authenticated using(public.has_role('developer'));
-- No client write policies for feature flags.

-- NOTE: Review/extend every RLS policy with your school-specific authorization model before production.
