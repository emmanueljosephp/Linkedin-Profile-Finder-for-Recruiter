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
    allow_origins=[
        "http://localhost:5173",
        "https://linkedin-profile-finder-beige.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SERPAPI_KEY = os.getenv("SERPAPI_KEY")


@app.get("/")
def home():
    return {"message": "Backend is working!"}


# ==========================================================
# PROFILE PARSER
# ==========================================================

def extract_profile_details(snippet: str):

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

    text = (
        snippet.replace("•", " ")
        .replace("|", " ")
        .replace("·", " ")
        .replace("–", "-")
    )

    # -------------------------
    # Headline
    # -------------------------

    headline_patterns = [
        r"as a ([A-Za-z0-9\s,&/()+\-]+)",
        r"as an ([A-Za-z0-9\s,&/()+\-]+)",
        r"currently working as a ([A-Za-z0-9\s,&/()+\-]+)",
        r"currently working as an ([A-Za-z0-9\s,&/()+\-]+)",
        r"working as a ([A-Za-z0-9\s,&/()+\-]+)",
        r"working as an ([A-Za-z0-9\s,&/()+\-]+)",
        r"([A-Za-z0-9\s,&/()+\-]+?) at [A-Za-z0-9&.,'()\- ]+",
        r"([A-Za-z0-9\s,&/()+\-]+?) @",
        r"([A-Za-z0-9\s,&/()+\-]+?) \|",
    ]

    for pattern in headline_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            headline = match.group(1).strip()
            headline = re.sub(r"\s+", " ", headline)
            details["headline"] = headline
            break

    # -------------------------
    # Company
    # -------------------------

    company_patterns = [
        r"working for ([A-Za-z0-9&.,'()\- ]+?) as",
        r"works for ([A-Za-z0-9&.,'()\- ]+?) as",
        r"currently working at ([A-Za-z0-9&.,'()\- ]+)",
        r"currently at ([A-Za-z0-9&.,'()\- ]+)",
        r"employee at ([A-Za-z0-9&.,'()\- ]+)",
        r"at ([A-Za-z0-9&.,'()\- ]+)",
        r"@\s*([A-Za-z0-9&.,'()\- ]+)",
        r"\|\s*([A-Za-z0-9&.,'()\- ]+)",
        r",\s*([A-Za-z0-9&.,'()\- ]+)$",
    ]

    for pattern in company_patterns:
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            company = match.group(1).strip()
            company = re.sub(r"\s+", " ", company)
            details["company"] = company
            break
    # -------------------------
    # Location
    # -------------------------

    location_patterns = [
        r"based in ([A-Za-z\s,\-]+)",
        r"located in ([A-Za-z\s,\-]+)",
        r"from ([A-Za-z\s,\-]+)",
        r"living in ([A-Za-z\s,\-]+)",
        r"([A-Za-z\s]+,\s*[A-Za-z\s]+,\s*[A-Za-z\s]+)",
        r"([A-Za-z\s]+,\s*[A-Za-z\s]+)",
        r"(Greater\s+[A-Za-z\s]+Area)",
        r"([A-Za-z\s]+ Bay Area)",
    ]

    for pattern in location_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            location = match.group(1).strip()
            location = re.sub(r"\s+", " ", location)
            details["location"] = location
            break

      # -------------------------
    # Education
    # -------------------------

    education_patterns = [
        r"([A-Za-z0-9\s&,'().\-]+ University)",
        r"([A-Za-z0-9\s&,'().\-]+ College)",
        r"([A-Za-z0-9\s&,'().\-]+ Institute(?: of Technology)?)",
        r"([A-Za-z0-9\s&,'().\-]+ School)",
        r"(Bachelor(?:'s)? of [A-Za-z\s]+)",
        r"(Master(?:'s)? of [A-Za-z\s]+)",
        r"(MBA)",
        r"(PhD)",
        r"(B\.?Tech)",
        r"(M\.?Tech)",
        r"(B\.?E\.?)",
        r"(M\.?E\.?)",
    ]

    for pattern in education_patterns:
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            education = match.group(1).strip()
            education = re.sub(r"\s+", " ", education)
            details["education"] = education
            break

    # -------------------------
    # Experience
    # -------------------------

    experience_patterns = [
        r"(\d+\+?\s+years?(?: of experience)?)",
        r"over (\d+\+?\s+years?)",
        r"more than (\d+\+?\s+years?)",
        r"(\d+\+?\s+yrs?)",
    ]

    for pattern in experience_patterns:
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            details["experience"].append(match.group(1))
            break

        # -------------------------
    # Skills
    # -------------------------

    common_skills = [
        "Python",
        "Java",
        "JavaScript",
        "TypeScript",
        "React",
        "Angular",
        "Vue",
        "Node",
        "Express",
        "Spring",
        "Spring Boot",
        "Django",
        "Flask",
        "FastAPI",
        "AWS",
        "Azure",
        "Docker",
        "Kubernetes",
        "SQL",
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Oracle",
        "Git",
        "Linux",
        "REST",
        "REST API",
        "Microservices",
        "Machine Learning",
        "Artificial Intelligence",
        "TensorFlow",
        "PyTorch",
    ]
    normalized_text = text.lower()

    for skill in common_skills:
        if skill.lower() in normalized_text:
            details["skills"].append(skill)

    details["skills"] = list(dict.fromkeys(details["skills"]))

    return details


# ==========================================================
# TITLE PARSER
# ==========================================================

def parse_google_title(title: str):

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


# ==========================================================
# SEARCH ENDPOINT
# ==========================================================

@app.get("/search")
def search(
    smartKey: str = "",
    name: str = "",
    job: str = "",
    company: str = "",
    location: str = "",
    industry: str = "",
    skills: str = "",
):
    query_parts = [
        "site:linkedin.com/in",
        "-jobs",
        "-posts",
        "-company",
        "LinkedIn",
    ]

    if smartKey.strip():
        query_parts.append(smartKey.strip())
    else:
        if name.strip():
            query_parts.append(f'"{name.strip()}"')

        if job.strip():
            query_parts.append(f'"{job.strip()}"')

        if company.strip():
            query_parts.append(f'"{company.strip()}"')

        if location.strip():
            query_parts.append(f'"{location.strip()}"')

        if industry.strip():
            query_parts.append(f'"{industry.strip()}"')

        if skills.strip():
            query_parts.append(f'"{skills.strip()}"')

    query = " ".join(query_parts)

    print("\n===============================")
    print("Search Query:")
    print(query)
    print("===============================\n")

    # ---------------------------------------
    # Fetch multiple Google pages
    # ---------------------------------------

    all_results = []

    for start in [0, 10, 20, 30]:
        params = {
            "engine": "google",
            "q": query,
            "api_key": SERPAPI_KEY,
            "num": 10,
            "start": start,
        }

        google_search = GoogleSearch(params)
        results = google_search.get_dict()

        organic_results = results.get("organic_results", [])

        print(f"Page {start // 10 + 1}: {len(organic_results)} results")

        all_results.extend(organic_results)

    print(f"Total Google results: {len(all_results)}")

    # ---------------------------------------
    # Build profiles
    # ---------------------------------------

    profiles = []

    for result in all_results:

        title = result.get("title", "")
        snippet = result.get("snippet", "")
        link = result.get("link", "")

        if "linkedin.com/in/" not in link:
            continue

        title_data = parse_google_title(title)
        details = extract_profile_details(snippet)

        profile = {
            "name": title_data["name"],
            "job": title_data["job"],
            "headline": details["headline"] or title_data["job"],
            "company": details["company"] or title_data["company"],
            "location": details["location"],
            "linkedin": link,
            "snippet": snippet,
            "about": snippet,
            "summary": snippet,
            "bio": snippet,
            "education": details["education"],
            "experience": details["experience"],
            "skills": details["skills"],
            "projects": details["projects"],
            "certifications": details["certifications"],
        }

        profiles.append(profile)

    # ---------------------------------------
    # Remove duplicates
    # ---------------------------------------

    unique_profiles = []
    seen = set()

    for profile in profiles:
        if profile["linkedin"] in seen:
            continue

        seen.add(profile["linkedin"])
        unique_profiles.append(profile)

    profiles = unique_profiles

    # ---------------------------------------
    # Filter by name
    # ---------------------------------------

    if name.strip():
        search_name = name.lower().strip()

        profiles = [
            p for p in profiles
            if search_name in p["name"].lower()
        ]

    # ---------------------------------------
    # Sort best profiles first
    # ---------------------------------------

    profiles.sort(
        key=lambda p: (
            p["headline"] == "",
            p["company"] == "",
            p["location"] == "",
            p["name"] == "",
        )
    )

    print(f"Returning {len(profiles)} profiles")

    return profiles
