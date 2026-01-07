"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { checkCompatibility } from "@/lib/api";

export const CompatibilityCheck = () => {
    const [fishInput, setFishInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleCheck = async () => {
        if (!fishInput) return;
        setLoading(true);
        setResult(null);
        try {
            const fishList = fishInput.split(",").map(f => f.trim());
            const data = await checkCompatibility(fishList);
            setResult(data);
        } catch (error) {
            console.error(error);
            alert("Compatibility check failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>1. Enter Fish Species</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-medium mb-1 block">Species List (comma separated)</label>
                        <Input
                            placeholder="e.g. Betta, Neon Tetra, Guppy"
                            value={fishInput}
                            onChange={(e) => setFishInput(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleCheck} disabled={loading || !fishInput}>
                        {loading ? "Checking..." : "Check Compatibility"}
                    </Button>
                </CardContent>
            </Card>

            <Card className={result ? "border-blue-500 border-2" : ""}>
                <CardHeader>
                    <CardTitle>2. Compatibility Result</CardTitle>
                </CardHeader>
                <CardContent>
                    {!result ? (
                        <p className="text-gray-400 italic">Result will appear here...</p>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="text-4xl font-bold text-blue-600">{result.compatibility_score}</div>
                                <div className="text-sm text-gray-500">Compatibility Score</div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-red-600 mb-1">Potential Issues:</h4>
                                <ul className="list-disc list-inside text-sm text-gray-700">
                                    {result.issues.map((issue: string, i: number) => (
                                        <li key={i}>{issue}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-green-50 p-4 rounded-md">
                                <h4 className="font-semibold text-green-900">Advice:</h4>
                                <p className="text-green-800 text-sm">{result.recommendations}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
