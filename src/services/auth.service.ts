import { supabase } from '../lib/supabase';

export interface LoginCredentials {
    email: string;
    password: string;
}

export async function loginUser(credentials: LoginCredentials) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

export async function logoutUser() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        throw new Error(error.message);
    }
}

export async function getCurrentSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
        throw new Error(error.message);
    }

    return data.session;
}
