'use client';

import { useTranslations } from 'next-intl';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Link } from '@/navigation';

export const Header = () => {
    const t = useTranslations('Index'); // Using Index messages for now
    const { user, signIn, signOut, loading } = useAuth();

    return (
        <header className="absolute inset-x-0 top-0 z-50">
            <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
                <div className="flex lg:flex-1">
                    <Link href="/" className="-m-1.5 p-1.5 font-bold text-2xl">
                        🐠 Aquarium AI
                    </Link>
                </div>
                <div className="flex flex-1 justify-end gap-x-6 items-center">
                    {loading ? (
                        <span className="text-sm text-gray-500">Loading...</span>
                    ) : user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium">Hello, {user.full_name}</span>
                            <Button variant="outline" size="sm" onClick={signOut}>
                                Sign out
                            </Button>
                        </div>
                    ) : (
                        <Button variant="default" size="sm" onClick={signIn}>
                            Log in (Mock)
                        </Button>
                    )}
                </div>
            </nav>
        </header>
    );
};
