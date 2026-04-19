
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://drxjcjtxxlfwmnmrwmlo.supabase.co';
// Note: Dans un environnement de production réel, cette clé devrait être dans un .env
const supabaseKey = 'sb_publishable_mGKbO6mxPLl8m5moUr5O7A_rla76edr';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * SCHEMA RECOMMANDÉ POUR VOTRE BASE DE DONNÉES SUPABASE :
 * 
 * -- Table des profils (extension de auth.users)
 * create table profiles (
 *   id uuid references auth.users on delete cascade primary key,
 *   email text unique,
 *   full_name text,
 *   role text check (role in ('citizen', 'agent')) default 'citizen',
 *   phone text,
 *   created_at timestamp with time zone default timezone('utc'::text, now())
 * );
 * 
 * -- Table des demandes
 * create table requests (
 *   id uuid default gen_random_uuid() primary key,
 *   user_id uuid references auth.users on delete cascade,
 *   user_name text,
 *   email text,
 *   type text,
 *   status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
 *   data jsonb,
 *   attachments jsonb default '[]'::jsonb,
 *   admin_comment text,
 *   is_read boolean default false,
 *   created_at timestamp with time zone default timezone('utc'::text, now()),
 *   processed_at timestamp with time zone
 * );
 */
