from flask import (
    Flask,
    render_template,
    request,
    redirect,
    url_for,
    abort,
    flash
)

from dotenv import load_dotenv
from pathlib import Path
from datetime import datetime

import json
import os
import re
import secrets


# =========================================================
# PROJECT CONFIGURATION
# =========================================================

BASE_DIR = Path(__file__).resolve().parent

DATA_DIR = BASE_DIR / "data"

BLOGS_FILE = DATA_DIR / "blogs.json"

load_dotenv(BASE_DIR / ".env")


app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static"
)

app.secret_key = (
    os.getenv("SECRET_KEY")
    or secrets.token_hex(32)
)


# =========================================================
# TECHNICAL TERRITORIES
# =========================================================

TERRITORIES = {

    "llm-agentic-systems": {

        "name": "LLMs, RAG & Agentic Systems",

        "image": "llm-agentic-systems.webp",

        "description": (
            "Language models, retrieval systems, "
            "reasoning and intelligent agents."
        )

    },

    "machine-learning": {

        "name": "Machine Learning & AI Concepts",

        "image": "machine-learning.webp",

        "description": (
            "The foundations, algorithms and concepts "
            "behind artificial intelligence."
        )

    },

    "data-engineering": {

        "name": "Data Engineering & Analytics",

        "image": "data-engineering.webp",

        "description": (
            "Data pipelines, processing, analytics "
            "and modern data architectures."
        )

    },

    "cloud-infrastructure": {

        "name": "Cloud & Infrastructure",

        "image": "cloud-infrastructure.webp",

        "description": (
            "Cloud platforms, distributed systems "
            "and scalable infrastructure."
        )

    },

    "software-engineering": {

        "name": "Software Engineering & Developer Tools",

        "image": "software-engineering.webp",

        "description": (
            "Programming, development practices "
            "and modern engineering tools."
        )

    },

    "ai-infrastructure": {

        "name": "AI Infrastructure, Hardware & Industry",

        "image": "ai-infrastructure.webp",

        "description": (
            "AI hardware, computing infrastructure "
            "and emerging industry developments."
        )

    }

}


# =========================================================
# SLUG GENERATION
# =========================================================

def create_slug(text):

    text = str(text or "").lower().strip()

    text = re.sub(
        r"[^a-z0-9\s-]",
        "",
        text
    )

    text = re.sub(
        r"[\s-]+",
        "-",
        text
    )

    return text.strip("-")


# =========================================================
# BLOG DATABASE
# =========================================================

def load_blogs():

    if not BLOGS_FILE.exists():

        app.logger.warning(
            "Blog database not found: %s",
            BLOGS_FILE
        )

        return []

    try:

        with open(
            BLOGS_FILE,
            "r",
            encoding="utf-8-sig"
        ) as file:

            blogs = json.load(file)

    except (json.JSONDecodeError, OSError) as error:

        app.logger.error(
            "Unable to load blog database: %s",
            error
        )

        return []

    if not isinstance(blogs, list):

        app.logger.error(
            "blogs.json must contain a list of articles."
        )

        return []

    valid_blogs = []

    for blog in blogs:

        if not isinstance(blog, dict):
            continue

        if not blog.get("slug"):

            blog["slug"] = create_slug(
                blog.get("title", "article")
            )

        valid_blogs.append(blog)

    return valid_blogs


# =========================================================
# ARTICLE LOOKUP
# =========================================================

def get_blog_by_slug(slug):

    for blog in load_blogs():

        if blog.get("slug") == slug:

            return blog

    return None


# =========================================================
# TERRITORY LOOKUP
# =========================================================

def get_territory_slug(category):

    category_slug = create_slug(category)

    for slug, territory in TERRITORIES.items():

        if category_slug == slug:

            return slug

        if category_slug == create_slug(
            territory["name"]
        ):

            return slug

    return category_slug


# =========================================================
# TOPIC GENERATION
# =========================================================

def get_topics(blogs=None):

    if blogs is None:

        blogs = load_blogs()

    topics = {}

    for blog in blogs:

        topic = blog.get("category") or "Other"

        if topic not in topics:

            topics[topic] = {

                "name": topic,

                "slug": create_slug(topic),

                "territory_slug": get_territory_slug(
                    topic
                ),

                "count": 0

            }

        topics[topic]["count"] += 1

    return list(topics.values())


# =========================================================
# TERRITORY DATA
# =========================================================

def get_territories(blogs=None):

    if blogs is None:

        blogs = load_blogs()

    territories = {

        slug: {

            **territory,

            "slug": slug,

            "count": 0

        }

        for slug, territory in TERRITORIES.items()

    }

    for blog in blogs:

        territory_slug = get_territory_slug(
            blog.get("category", "")
        )

        if territory_slug in territories:

            territories[territory_slug]["count"] += 1

    return territories


# =========================================================
# FEATURED ARTICLES
# =========================================================

def get_featured_blogs(blogs=None, limit=3):

    if blogs is None:

        blogs = load_blogs()

    featured = [

        blog for blog in blogs

        if blog.get("featured", False)

    ]

    if not featured:

        featured = blogs

    return featured[:limit]


# =========================================================
# ARTICLE FILTERING
# =========================================================

def filter_blogs(
    blogs,
    search_query="",
    selected_topic=""
):

    search_query = search_query.strip().lower()

    selected_topic = selected_topic.strip().lower()

    if search_query:

        blogs = [

            blog for blog in blogs

            if any(

                search_query in str(
                    blog.get(field) or ""
                ).lower()

                for field in (
                    "title",
                    "description",
                    "category"
                )

            )

        ]

    if selected_topic:

        blogs = [

            blog for blog in blogs

            if (

                create_slug(
                    blog.get("category", "")
                ) == selected_topic

                or

                get_territory_slug(
                    blog.get("category", "")
                ) == selected_topic

            )

        ]

    return blogs


# =========================================================
# GLOBAL TEMPLATE DATA
# =========================================================

@app.context_processor
def global_template_data():

    blogs = load_blogs()

    return {

        "current_year": datetime.now().year,

        "site_name": "M2Analytics",

        "topics": get_topics(blogs),

        "territories": get_territories(blogs),

        "total_articles": len(blogs)

    }


# =========================================================
# HOME PAGE
# =========================================================

@app.get("/")
def home():

    blogs = load_blogs()

    return render_template(

        "index.html",

        active_page="home",

        featured_blogs=get_featured_blogs(blogs),

        territories=get_territories(blogs),

        total_articles=len(blogs)

    )


# =========================================================
# INSIGHTS PAGE
# =========================================================

@app.get("/insights")
def insights():

    all_blogs = load_blogs()

    search_query = (

        request.args.get("q")

        or request.args.get("search")

        or ""

    ).strip()

    selected_topic = request.args.get(
        "topic",
        ""
    ).strip().lower()

    blogs = filter_blogs(

        all_blogs,

        search_query=search_query,

        selected_topic=selected_topic

    )

    return render_template(

        "insights.html",

        active_page="insights",

        blogs=blogs,

        search_query=search_query,

        selected_topic=selected_topic,

        territories=get_territories(all_blogs),

        total_articles=len(all_blogs),

        result_count=len(blogs)

    )


# =========================================================
# INDIVIDUAL ARTICLE
# =========================================================

@app.get("/insights/<slug>")
def article(slug):

    blog = get_blog_by_slug(slug)

    if blog is None:

        abort(404)

    blogs = load_blogs()

    category = blog.get("category")

    related_blogs = [

        item for item in blogs

        if item.get("slug") != slug

        and item.get("category") == category

    ][:3]

    return render_template(

        "article.html",

        active_page="insights",

        blog=blog,

        related_blogs=related_blogs

    )


# =========================================================
# TOPICS PAGE
# =========================================================

@app.get("/topics")
def topics():

    blogs = load_blogs()

    return render_template(

        "topics.html",

        active_page="topics",

        topic_list=get_topics(blogs),

        territories=get_territories(blogs),

        total_articles=len(blogs)

    )


# =========================================================
# LEGACY TOPICS ENDPOINT
# =========================================================

app.add_url_rule(

    "/topics",

    endpoint="topics_page",

    view_func=topics,

    methods=["GET"]

)


# =========================================================
# INDIVIDUAL TERRITORY
# =========================================================

@app.get("/topics/<slug>")
def territory(slug):

    blogs = load_blogs()

    territory_slug = get_territory_slug(slug)

    territories = get_territories(blogs)

    selected_territory = territories.get(
        territory_slug
    )

    filtered_blogs = filter_blogs(

        blogs,

        selected_topic=territory_slug

    )

    if selected_territory is None:

        if not filtered_blogs:

            abort(404)

        return redirect(

            url_for(

                "insights",

                topic=slug

            )

        )

    return render_template(

        "territory.html",

        active_page="topics",

        territory=selected_territory,

        territory_slug=territory_slug,

        blogs=filtered_blogs,

        total_articles=len(filtered_blogs)

    )


# =========================================================
# LEGACY INDIVIDUAL TOPIC ENDPOINT
# =========================================================

def topic_articles(topic_slug):

    return territory(topic_slug)


app.add_url_rule(

    "/topics/<topic_slug>",

    endpoint="topic_articles",

    view_func=topic_articles,

    methods=["GET"]

)


# =========================================================
# ABOUT PAGE
# =========================================================

@app.get("/about")
def about():

    blogs = load_blogs()

    return render_template(

        "about.html",

        active_page="about",

        total_articles=len(blogs),

        territories=get_territories(blogs)

    )


# =========================================================
# CONTACT PAGE AND FORM
# =========================================================

@app.route(
    "/contact",
    methods=["GET", "POST"]
)
def contact():

    if request.method == "GET":

        return render_template(

            "contact.html",

            active_page="contact"

        )

    name = request.form.get(
        "name",
        ""
    ).strip()

    email = request.form.get(
        "email",
        ""
    ).strip()

    message = request.form.get(
        "message",
        ""
    ).strip()

    if not name or not email or not message:

        flash(
            "Please complete all fields.",
            "error"
        )

        return redirect(
            url_for("contact")
        )

    if not is_valid_email(email):

        flash(
            "Please enter a valid email address.",
            "error"
        )

        return redirect(
            url_for("contact")
        )

    # Email delivery and database storage
    # will be connected during backend integration.

    flash(

        "Contact submissions are not enabled yet.",

        "info"

    )

    return redirect(
        url_for("contact")
    )


# =========================================================
# EMAIL VALIDATION
# =========================================================

def is_valid_email(email):

    return bool(

        re.fullmatch(

            r"[^@\s]+@[^@\s]+\.[^@\s]+",

            email

        )

    )


# =========================================================
# NEWSLETTER SUBSCRIPTION
# =========================================================

@app.post("/subscribe")
def subscribe():

    email = request.form.get(
        "email",
        ""
    ).strip()

    if not is_valid_email(email):

        flash(

            "Please enter a valid email address.",

            "error"

        )

        return redirect(
            url_for("home") + "#newsletter"
        )

    # Newsletter provider integration is pending.

    flash(

        "Newsletter subscriptions are not enabled yet.",

        "info"

    )

    return redirect(
        url_for("home") + "#newsletter"
    )


# =========================================================
# 404 ERROR PAGE
# =========================================================

@app.errorhandler(404)
def page_not_found(error):

    return render_template(

        "404.html",

        active_page=None

    ), 404


# =========================================================
# APPLICATION ENTRY POINT
# =========================================================

if __name__ == "__main__":

    app.run(

        debug=True,

        host="127.0.0.1",

        port=5000

    )
