import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@/navigation';

export const Hero = () => {
    const t = useTranslations('Index');

    return (
        <div className="relative isolate px-6 pt-14 lg:px-8 bg-gradient-to-b from-blue-50 to-white dark:from-slate-950 dark:to-slate-900">
            <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl">
                    {t('title')}
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                    {t('subtitle')}
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <Link href="/dashboard">
                        <Button size="lg" className="rounded-full text-lg px-8">
                            {t('start_diagnosis')}
                        </Button>
                    </Link>
                    <Button variant="ghost" size="lg">
                        Learn more <span aria-hidden="true">→</span>
                    </Button>
                </div>

                <div className="mt-12 opacity-80">
                    <Card>
                        <CardContent className="p-6">
                            <p className="text-sm text-gray-500">
                                Universal Template v1.0 • Next.js 14 • Tailwind • Shadcn/ui
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
