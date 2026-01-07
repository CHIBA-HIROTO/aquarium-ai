"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { analyzeAquarium } from "@/lib/api";

export const DiagnosisPanel = () => {
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleAnalyze = async () => {
        setAnalyzing(true);
        setResult(null);
        try {
            const data = await analyzeAquarium();
            setResult(data);
        } catch (error) {
            console.error(error);
            alert("Analysis failed. Is the backend running?");
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card>
                <CardHeader>
                    <CardTitle>1. Upload Photo</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                        <p className="text-gray-500">Click to upload or drag & drop</p>
                        <p className="text-xs text-gray-400 mt-2">
                            (Simulated: No actual file needed for mock)
                        </p>
                    </div>

                    <Button
                        onClick={handleAnalyze}
                        disabled={analyzing}
                        className="w-full"
                    >
                        {analyzing ? "Analyzing..." : "Diagnose Now"}
                    </Button>
                </CardContent>
            </Card>

            {/* Result Section */}
            <Card className={result ? "border-green-500 border-2" : ""}>
                <CardHeader>
                    <CardTitle>2. Diagnosis Result</CardTitle>
                </CardHeader>
                <CardContent>
                    {!result ? (
                        <p className="text-gray-400 italic">Result will appear here...</p>
                    ) : (
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-bold text-lg text-red-600">
                                    {result.diagnosis}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Confidence: {result.confidence * 100}%
                                </p>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-md">
                                <h4 className="font-semibold text-blue-900">Advice:</h4>
                                <p className="text-blue-800">{result.advice}</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2">Recommended Products:</h4>
                                <ul className="list-disc list-inside space-y-1">
                                    {result.recommended_products.map((p: any, i: number) => (
                                        <li key={i}>
                                            <a
                                                href={p.url}
                                                target="_blank"
                                                className="text-blue-600 hover:underline"
                                            >
                                                {p.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
