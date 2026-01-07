export interface User {
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
    credits: number; // For AI usage
    is_premium: boolean;
}

export interface AuthState {
    user: User | null;
    loading: boolean;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
}
