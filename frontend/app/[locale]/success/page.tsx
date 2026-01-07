"use client";

import { useSearchParams } from "next/navigation";
import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <Card className="max-w-md w-full text-center">
                <CardHeader>
                    <CardTitle className="text-green-600 text-2xl">Payment Successful!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-gray-600">
                        Thank you for your purchase. Your credits have been updated.
                    </p>
                    <div className="bg-gray-100 p-2 rounded text-xs text-gray-500 font-mono">
                        Session ID: {sessionId}
                    </div>
                    <Link href="/dashboard">
                        <Button className="w-full">Return to Dashboard</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
