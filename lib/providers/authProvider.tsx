'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { UserProfileTypes, UserTypes } from '@lib/types';

export interface AuthState {
    user: UserTypes | null;
    profile: UserProfileTypes | null;
    roles: string[];
}

interface AuthContextValue extends AuthState {
    loading: boolean;
    refreshUser: () => Promise<void>;
}

const emptyState: AuthState = { user: null, profile: null, roles: [] };

// Default value lets components render signed-out outside a provider (e.g. in Storybook)
const AuthContext = createContext<AuthContextValue>({
    ...emptyState,
    loading: false,
    refreshUser: async () => {},
});

interface AuthProviderProps {
    children: React.ReactNode;
    /** Loads the current user. Wire this to the project's auth backend. */
    loadUser?: () => Promise<AuthState>;
}

export function AuthProvider({ children, loadUser }: AuthProviderProps) {
    const [state, setState] = useState<AuthState>(emptyState);
    const [loading, setLoading] = useState(Boolean(loadUser));

    const refreshUser = useCallback(async () => {
        if (!loadUser) return;
        setLoading(true);
        try {
            setState(await loadUser());
        } catch (error) {
            console.error('Failed to load user:', error);
            setState(emptyState);
        } finally {
            setLoading(false);
        }
    }, [loadUser]);

    // Initial load. State is only set once the promise settles, so the effect
    // doesn't trigger a synchronous re-render; `loading` already starts true.
    useEffect(() => {
        if (!loadUser) return;
        let cancelled = false;

        loadUser()
            .then((next) => {
                if (!cancelled) setState(next);
            })
            .catch((error) => {
                console.error('Failed to load user:', error);
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [loadUser]);

    return (
        <AuthContext.Provider value={{ ...state, loading, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useUser = () => useContext(AuthContext);
