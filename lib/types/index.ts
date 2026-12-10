export * from './types.types';

export interface UserTypes {
    id: string;
    email: string;
}

export interface UserProfileTypes {
    first_name?: string;
    last_name?: string;
    avatar_url?: string;
    active_role?: string;
    is_verified?: boolean;
    created_at: string;
    updated_at: string;
}
