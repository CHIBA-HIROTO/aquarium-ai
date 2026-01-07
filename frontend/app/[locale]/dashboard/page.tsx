"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DiagnosisPanel } from "@/components/dashboard/DiagnosisPanel";
import { CompatibilityCheck } from "@/components/dashboard/CompatibilityCheck";

export default function DashboardPage() {
    const t = useTranslations("Index");

    const handleBuyCredits = async () => {
        try {
            // Trigger mock checkout
            const { createCheckoutSession } = await import("@/lib/api");
            const { checkout_url } = await createCheckoutSession("mock-user-123", "price_test");
            window.location.href = checkout_url;
        } catch (error) {
            console.error(error);
            alert("Failed to start checkout");
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8 pt-24">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Aquarium AI Advisor</h1>
                <Button variant="outline" onClick={handleBuyCredits}>
                    Buy Credits (Mock)
                </Button>
            </div>

            <Tabs defaultValue="diagnosis" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8 max-w-[400px]">
                    <TabsTrigger value="diagnosis">AI Diagnosis</TabsTrigger>
                    <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
                </TabsList>
                <TabsContent value="diagnosis">
                    <DiagnosisPanel />
                </TabsContent>
                <TabsContent value="compatibility">
                    <CompatibilityCheck />
                </TabsContent>
            </Tabs>
        </div>
    );
}
