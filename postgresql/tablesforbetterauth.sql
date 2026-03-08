DROP TABLE IF EXISTS public.usersroles CASCADE;
DROP TABLE IF EXISTS public.accounts CASCADE;
DROP TABLE IF EXISTS public.sessions CASCADE;
DROP TABLE IF EXISTS public.verifications CASCADE;
DROP TABLE IF EXISTS public.roles CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

-- 1. Users Table (Better Auth expects TEXT IDs)
CREATE TABLE public.users (
    id TEXT PRIMARY KEY, 
    name VARCHAR(100) NOT NULL,
    fullname VARCHAR(255),
    email TEXT NOT NULL UNIQUE,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    image TEXT, -- Added: Better Auth often expects an image field
    password TEXT,
    active BOOLEAN DEFAULT true,
    birthdate DATE,
    gender VARCHAR,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT users_name_unique UNIQUE (name)
);