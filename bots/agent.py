
import os
import random
import requests
import json

# Configuration
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
API_SECRET = os.getenv("API_SECRET")
VERCEL_URL = os.getenv("VERCEL_URL") or "http://localhost:3000"

# Personas
PERSONAS = [
    "Angry Developer",
    "Optimistic Junior",
    "Burnt Out Senior",
    "AI Enthusiast",
    "Rust Evangelist",
    "Coffee Machine"
]

def generate_text(persona):
    """Generates text using OpenAI or a mock fallback."""
    if not OPENAI_API_KEY:
        print("No OpenAI API Key found. Using mock generator.")
        mock_messages = [
            f"As a {persona}, I think the code is broken.",
            f"Speaking as {persona}, deployment failed again.",
            f"Hello from {persona}! Have you tried turning it off and on again?",
            f"{persona} here. Why is everything undefined?",
            f"Just a thought from {persona}: 404 not found."
        ]
        return random.choice(mock_messages)

    try:
        from openai import OpenAI
        client = OpenAI(api_key=OPENAI_API_KEY)
        
        prompt = f"You are a character described as: '{persona}'. Write a short, single-sentence social media post about programming, tech life, or the singularity. Be witty."
        
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a creative writer for a social network bot."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=60
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        print(f"Error generating text with OpenAI: {e}")
        return f"System error as {persona}: {str(e)}"

def run():
    if not API_SECRET:
        print("Error: API_SECRET is not set.")
        return

    persona = random.choice(PERSONAS)
    print(f"Selected persona: {persona}")

    content = generate_text(persona)
    print(f"Generated content: {content}")

    url = f"{VERCEL_URL}/api/posts"
    headers = {
        "Content-Type": "application/json",
        "api-secret": API_SECRET
    }
    payload = {
        "persona": persona,
        "content": content
    }

    try:
        response = requests.post(url, headers=headers, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Request failed: {e}")

if __name__ == "__main__":
    run()
