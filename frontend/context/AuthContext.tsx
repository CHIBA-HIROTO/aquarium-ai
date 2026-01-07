"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, AuthState } from "@/lib/types";

const AuthContext = createContext<AuthState | undefined>(undefined);

// MOCK USER DATA
const MOCK_USER: User = {
    id: "mock-user-123",
    email: "demo@aquarium.ai",
    full_name: "Demo Aquarist",
    credits: 10,
    is_premium: true,
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate checking session on load
        const timer = setTimeout(() => {
            // For now, we start unauthenticated. 
            // Change to setUser(MOCK_USER) to auto-login for debug
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const signIn = async () => {
        setLoading(true);
        // Simulate network request
        await new Promise((resolve) => setTimeout(resolve, 800));
        setUser(MOCK_USER);
        setLoading(false);
    };

    const signOut = async () => {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setUser(null);
        setLoading(false);
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
