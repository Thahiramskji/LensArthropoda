# GEMINI SERVICE

import os
import google.generativeai as genai

from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=API_KEY)

model = genai.GenerativeModel(
    "gemini-2.5-flash-lite"
)


def generate_insect_insight(insect_name):

    prompt = f"""
Berikan informasi tentang serangga {insect_name}.

Format jawaban HARUS seperti berikut:

Nama Umum:
Nama Ilmiah:
Genus:
Famili:
Habitat:
Makanan:
Peran Ekosistem:
Fun Fact:

Jawab singkat dan jelas dalam Bahasa Indonesia.
"""

    try:

        response = model.generate_content(
            prompt
        )

        return response.text

    except Exception as e:

        print("GEMINI ERROR:", e)

        return f"Gemini unavailable: {str(e)}"