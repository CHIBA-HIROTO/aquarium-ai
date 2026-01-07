import os
import time
import json
from openai import AsyncOpenAI
from .prompts import SYSTEM_PROMPT

class AIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        self.client = AsyncOpenAI(api_key=self.api_key) if self.api_key else None

    async def analyze_image(self, image_bytes: bytes, context: str = ""):
        """
        Analyze an aquarium image using OpenAI GPT-4o.
        Fallback to mock if NO API KEY is set.
        """
        if not self.client:
            print("⚠️ No API Key found. Using Mock Response.")
            return self._mock_response()

        try:
            # TODO: Implement actual image encoding and request
            # For this step, we will still mock the *call* but prepare the structure
            # because we don't have the bytes handler ready in main.py yet.
            # Once main.py handles file uploads, we will implement the real API call here.
            
            # Simulated failure for now to force mock if called without bytes
            if not image_bytes and not context:
                 return self._mock_response()

            # Real implementation placeholder
            # response = await self.client.chat.completions.create(...)
            return self._mock_response()

        except Exception as e:
            print(f"Error calling OpenAI: {e}")
            return self._mock_response()

    async def check_compatibility(self, fish_list: list):
        """
        Check compatibility of fish species.
        """
        # Mock response for now
        time.sleep(1)
        return {
            "compatibility_score": 75,
            "issues": ["Betta might be aggressive towards Guppies if the tank is small."],
            "recommendations": "Ensure plenty of hiding spots and a tank size of at least 10 gallons."
        }

    def _mock_response(self):
        time.sleep(2) # Simulate latency
        return {
            "diagnosis": "Mock Diagnosis: Mild Algae Bloom",
            "confidence": 0.85,
            "advice": "Reduce lighting duration to 6 hours a day and perform a 30% water change.",
            "recommended_products": [
                {"name": "Seachem Flourish Excel", "url": "https://amazon.co.jp/dp/example"},
                {"name": "Scraper Tool", "url": "https://amazon.co.jp/dp/example2"}
            ]
        }

ai_service = AIService()
