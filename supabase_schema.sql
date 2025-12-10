-- Esquema Supabase para proyecto Maravillas
-- Pega este script en el SQL editor de Supabase y ejecútalo una sola vez.

-- =============================
-- TABLAS DE CONTENIDO PÚBLICO
-- =============================

-- Maravillas (equivalente al array `maravillas` de data.js)
create table if not exists public.maravillas (
  id          bigserial primary key,
  slug        text unique not null,
  nombre      text not null,
  imagen      text not null,
  descripcion text not null,
  intro       text,
  coords_lat  numeric,
  coords_lng  numeric,
  created_at  timestamptz not null default now()
);

-- Línea del tiempo de cada maravilla (`timeline`)
create table if not exists public.maravilla_timeline (
  id           bigserial primary key,
  maravilla_id bigint not null references public.maravillas(id) on delete cascade,
  anio         text not null,
  texto        text not null,
  orden        int not null default 0,
  created_at   timestamptz not null default now()
);

-- Curiosidades de cada maravilla (`curiosidades`)
create table if not exists public.maravilla_curiosidades (
  id           bigserial primary key,
  maravilla_id bigint not null references public.maravillas(id) on delete cascade,
  texto        text not null,
  orden        int not null default 0,
  created_at   timestamptz not null default now()
);

-- Blogs (equivalente al array `blogs`)
create table if not exists public.blogs (
  id         bigserial primary key,
  slug       text unique not null,
  titulo     text not null,
  img        text not null,
  excerpt    text not null,
  contenido  text, -- opcional: contenido completo del blog
  created_at timestamptz not null default now()
);

-- Guías de estudio (derivan de `guias` en data.js)
create table if not exists public.guias (
  id          bigserial primary key,
  maravilla_id bigint not null references public.maravillas(id) on delete cascade,
  nombre      text not null,
  slug        text not null,
  imagen      text not null,
  resumen     text,
  pdf         text,
  audio       text,
  created_at  timestamptz not null default now(),
  unique (maravilla_id, slug)
);

-- Niveles de cada guía (`niveles`)
create table if not exists public.guia_niveles (
  id         bigserial primary key,
  guia_id    bigint not null references public.guias(id) on delete cascade,
  nivel      text not null,      -- Básico / Intermedio / Avanzado
  duracion   text,
  contenido  text,
  orden      int not null default 0,
  created_at timestamptz not null default now()
);

-- =============================
-- TABLAS LIGADAS A USUARIOS
-- =============================

-- Perfil de usuarios de la app (ligado a auth.users)
create table if not exists public.perfiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  nombre      text,
  avatar_url  text,
  bio         text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Tabla de favoritos de maravillas por usuario
create table if not exists public.user_favoritos (
  id           bigserial primary key,
  user_id      uuid not null references auth.users(id) on delete cascade,
  maravilla_id bigint not null references public.maravillas(id) on delete cascade,
  created_at   timestamptz not null default now(),
  unique (user_id, maravilla_id)
);

-- Progreso de guías por usuario (por ejemplo, nivel completado)
create table if not exists public.user_progreso_guias (
  id            bigserial primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  guia_id       bigint not null references public.guias(id) on delete cascade,
  nivel_actual  text,          -- Básico / Intermedio / Avanzado
  porcentaje    numeric,       -- 0-100
  updated_at    timestamptz not null default now(),
  created_at    timestamptz not null default now(),
  unique (user_id, guia_id)
);

-- =============================
-- RLS (ROW LEVEL SECURITY)
-- =============================

-- ACTIVAR RLS EN TODAS LAS TABLAS
alter table public.maravillas              enable row level security;
alter table public.maravilla_timeline      enable row level security;
alter table public.maravilla_curiosidades  enable row level security;
alter table public.blogs                   enable row level security;
alter table public.guias                   enable row level security;
alter table public.guia_niveles            enable row level security;
alter table public.perfiles                enable row level security;
alter table public.user_favoritos          enable row level security;
alter table public.user_progreso_guias     enable row level security;

-- =============================
-- POLÍTICAS PARA CONTENIDO PÚBLICO
-- =============================

-- Maravillas: lectura pública, escritura sólo para usuarios autenticados (opcional)
create policy "Maravillas select pública"
  on public.maravillas
  for select
  using ( true );

create policy "Maravillas insert sólo autenticados"
  on public.maravillas
  for insert
  with check ( auth.role() = 'authenticated' );

create policy "Maravillas update sólo autenticados"
  on public.maravillas
  for update
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

create policy "Maravillas delete sólo autenticados"
  on public.maravillas
  for delete
  using ( auth.role() = 'authenticated' );

-- Timeline
create policy "Timeline select pública"
  on public.maravilla_timeline
  for select
  using ( true );

create policy "Timeline write sólo autenticados"
  on public.maravilla_timeline
  for all
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

-- Curiosidades
create policy "Curiosidades select pública"
  on public.maravilla_curiosidades
  for select
  using ( true );

create policy "Curiosidades write sólo autenticados"
  on public.maravilla_curiosidades
  for all
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

-- Blogs
create policy "Blogs select pública"
  on public.blogs
  for select
  using ( true );

create policy "Blogs write sólo autenticados"
  on public.blogs
  for all
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

-- Guías
create policy "Guías select pública"
  on public.guias
  for select
  using ( true );

create policy "Guías write sólo autenticados"
  on public.guias
  for all
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

-- Niveles de guía
create policy "Niveles guía select pública"
  on public.guia_niveles
  for select
  using ( true );

create policy "Niveles guía write sólo autenticados"
  on public.guia_niveles
  for all
  using ( auth.role() = 'authenticated' )
  with check ( auth.role() = 'authenticated' );

-- =============================
-- POLÍTICAS PARA TABLAS DE USUARIO
-- =============================

-- Perfiles: cada usuario sólo ve y modifica su propio perfil
create policy "Perfiles select por usuario"
  on public.perfiles
  for select
  using ( auth.uid() = id );

create policy "Perfiles insert por usuario"
  on public.perfiles
  for insert
  with check ( auth.uid() = id );

create policy "Perfiles update por usuario"
  on public.perfiles
  for update
  using ( auth.uid() = id )
  with check ( auth.uid() = id );

create policy "Perfiles delete por usuario"
  on public.perfiles
  for delete
  using ( auth.uid() = id );

-- Favoritos: cada usuario sólo ve y modifica sus propios registros
create policy "Favoritos select por usuario"
  on public.user_favoritos
  for select
  using ( auth.uid() = user_id );

create policy "Favoritos insert por usuario"
  on public.user_favoritos
  for insert
  with check ( auth.uid() = user_id );

create policy "Favoritos update por usuario"
  on public.user_favoritos
  for update
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create policy "Favoritos delete por usuario"
  on public.user_favoritos
  for delete
  using ( auth.uid() = user_id );

-- Progreso de guías: cada usuario sólo ve y modifica su propio progreso
create policy "Progreso guías select por usuario"
  on public.user_progreso_guias
  for select
  using ( auth.uid() = user_id );

create policy "Progreso guías insert por usuario"
  on public.user_progreso_guias
  for insert
  with check ( auth.uid() = user_id );

create policy "Progreso guías update por usuario"
  on public.user_progreso_guias
  for update
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create policy "Progreso guías delete por usuario"
  on public.user_progreso_guias
  for delete
  using ( auth.uid() = user_id );

-- =============================
-- NOTAS RÁPIDAS
-- =============================
-- 1. auth.users ya existe en Supabase, no necesitas crearla.
-- 2. Puedes precargar datos iniciales (maravillas, blogs, guías, etc.) con scripts
--    adicionales de INSERT o desde el panel de Supabase.
-- 3. Desde el frontend usarás la columna `slug` para buscar maravillas/guías/blogs.
