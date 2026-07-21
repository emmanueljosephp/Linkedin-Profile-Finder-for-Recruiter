from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from serpapi import GoogleSearch
from dotenv import load_dotenv
import os
import re

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://linkedin-profile-finder-beige.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SERPAPI_KEY = os.getenv("SERPAPI_KEY")


@app.get("/")
def home():
    return {"message": "Backend is working!"}


def extract_profile_details(snippet: str):
    """
    Extract structured information from Google/LinkedIn snippets.
    """

    details = {
        "headline": "",
        "company": "",
        "education": "",
        "location": "",
        "experience": [],
        "skills": [],
        "projects": [],
        "certifications": [],
    }

    if not snippet:
        return details

    snippet = snippet.replace("•", "·")

    parts = [p.strip() for p in snippet.split("·") if p.strip()]

    # Usually the first part is the headline
    if parts:
        details["headline"] = parts[0]

    for part in parts:

        lower = part.lower()

        # Experience
        if lower.startswith("experience:"):
            company = part.split(":", 1)[1].strip()
            details["company"] = company
            details["experience"].append(company)

        # Education
        elif lower.startswith("education:"):
            details["education"] = part.split(":", 1)[1].strip()

        # Location (only if explicitly mentioned)
        elif lower.startswith("location:"):
            details["location"] = part.split(":", 1)[1].strip()

        # Skills
        elif lower.startswith("skills:"):
            value = part.split(":", 1)[1].strip()
            details["skills"] = [
                skill.strip()
                for skill in value.split(",")
                if skill.strip()
            ]

        # Detect "Software Engineer at Google"
        elif " at " in part.lower() and not details["company"]:
            pieces = re.split(r"\bat\b", part, flags=re.IGNORECASE)

            if len(pieces) >= 2:
                details["headline"] = pieces[0].strip()
                details["company"] = pieces[1].strip()

    return details


def parse_google_title(title: str):
    """
    Parse Google titles like:

    John Smith - Software Engineer - Google

    into:
        name = John Smith
        job = Software Engineer
        company = Google
    """

    parsed = {
        "name": title,
        "job": "",
        "company": "",
    }

    if not title:
        return parsed

    parts = [p.strip() for p in title.split(" - ") if p.strip()]

    if len(parts) >= 3:
        parsed["name"] = parts[0]
        parsed["job"] = parts[1]
        parsed["company"] = parts[2]

    elif len(parts) == 2:
        parsed["name"] = parts[0]
        parsed["job"] = parts[1]

    return parsed


@app.get("/search")
def search(
    name: str = "",
    job: str = "",
    company: str = "",
    location: str = "",
    industry: str = "",
    skills: str = "",
):
    query_parts = ["site:linkedin.com/in"]

    if name:
        query_parts.append(f'"{name}"')

    if job:
        query_parts.append(f'"{job}"')

    if company:
        query_parts.append(company)

    if location:
        query_parts.append(location)

    if industry:
        query_parts.append(f'"{industry}"')

    if skills:
        query_parts.append(skills)

    query = " ".join(query_parts)

    params = {
        "engine": "google",
        "q": query,
        "api_key": SERPAPI_KEY,
        "num": 100,
    }

    search = GoogleSearch(params)
    results = search.get_dict()

    print("Search Query:", query)

    profiles = []

    for result in results.get("organic_results", []):

        snippet = result.get("snippet", "")

        details = extract_profile_details(snippet)

        title_data = parse_google_title(result.get("title", ""))

        profiles.append(
            {
                # Interview-required fields
                "name": title_data["name"],
                "job": title_data["job"],
                "headline": details["headline"] or title_data["job"],
                "company": details["company"] or title_data["company"],
                "location": details["location"],

                # Existing fields
                "linkedin": result.get("link", ""),
                "snippet": snippet,
                "education": details["education"],
                "experience": details["experience"],
                "skills": details["skills"],
                "projects": details["projects"],
                "certifications": details["certifications"],
            }
        )

    return profiles