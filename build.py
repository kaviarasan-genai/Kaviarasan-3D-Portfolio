
from pathlib import Path
from jinja2 import Environment, FileSystemLoader
import shutil

# Project directories
ROOT = Path(__file__).resolve().parent
TEMPLATE_DIR = ROOT / "templates"
STATIC_DIR = ROOT / "static"
OUTPUT_DIR = ROOT / "docs"

# Portfolio information
portfolio = {
    "name": "Kaviarasan P",
    "first_name": "Kaviarasan",
    "role": "Generative AI Engineer",
    "tagline": "Building intelligent solutions with AI, Python & Machine Learning.",
    "location": "India",
    "github": "https://github.com/kaviarasan-genai",
    "linkedin": "https://www.linkedin.com/in/kavi0211",
    "gmail": "kaviarasan021104@gmail.com",

    "skills": [
        "Python", "Machine Learning", "Deep Learning",
        "Generative AI", "TensorFlow", "PyTorch",
        "Computer Vision", "OpenCV", "LangChain",
        "SQL", "Pandas", "NumPy", "Git", "GitHub"
    ],

    "projects": [
        {
            "number": "01",
            "name": "H.O.N.E.Y.",
            "category": "Generative AI / Voice Assistant",
            "description": (
                "A modular, voice-enabled desktop AI assistant "
                "with speech recognition, wake-word detection, "
                "LLM reasoning and desktop automation."
            ),
            "technologies": [
                "Python", "Generative AI", "Speech Recognition",
                "LLM APIs", "Desktop Automation"
            ],
            "github": "https://github.com/kaviarasan-genai"
        },
        {
            "number": "02",
            "name": "DriverGuard AI",
            "category": "Deep Learning / Computer Vision",
            "description": (
                "A real-time driver safety system using CNN "
                "classification to detect eye closure, yawning "
                "and increasing drowsiness risk."
            ),
            "technologies": [
                "Python", "TensorFlow", "Keras",
                "CNN", "OpenCV"
            ],
            "github": "https://github.com/kaviarasan-genai"
        },

       {
            "number": "03",
            "name": "Food Delivery Prediction",
            "category": "Machine Learning",
            "description": (
                "A Random Forest classification project for "
                "food delivery demand forecasting and "
                "model evaluation."
            ),
            "technologies": [
                "Python", "Random Forest",
                "Scikit-learn","Numpy", "Pandas"
            ],
            "github": "https://github.com/kaviarasan-genai/ML_Mini_project"
        },

        {
            "number": "04",
            "name": "Credit Card Fraud Detection",
            "category": "Machine Learning",
            "description": (
                "A Random Forest classification project for "
                "fraudulent transaction identification and "
                "model evaluation."
            ),
            "technologies": [
                "Python", "Random Forest",
                "Scikit-learn", "Pandas"
            ],
            "github": "https://github.com/kaviarasan-genai/ML_Main_Projects/blob/main/Credit_Card_random.ipynb"
        },
        {
            "number": "05",
            "name": "Lung Cancer Prediction",
            "category": "Deep Learning / Image Classification",
            "description": (
                "An image classification project using "
                "TensorFlow and Keras with medical imaging data."
            ),
            "technologies": [
                "Python", "CNN", "TensorFlow", "Keras"
            ],
            "github": "https://github.com/kaviarasan-genai/Lung_cancer_DL_pro"
        }
    ],

    "education": {
        "degree": "B.Tech - Information Technology",
        "college": "RAAK College of Engineering and Technology",
        "location": "Pondicherry",
        "year": "2022 - 2026"
    },

    "certifications": [
        "Python Programming - Techpanda (2026)",
        "Generative AI, Machine Learning & Deep Learning - Techpanda (2026)"
    ]
}


def build_portfolio():
    print("\nBuilding Kaviarasan's 3D Portfolio...")

    # Create output directory
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    # Initialize Jinja2
    env = Environment(
        loader=FileSystemLoader(str(TEMPLATE_DIR)),
        autoescape=True
    )

    # Render HTML template
    template = env.get_template("index.html")
    html = template.render(portfolio=portfolio)

    # Generate index.html
    output_file = OUTPUT_DIR / "index.html"
    output_file.write_text(html, encoding="utf-8")

    # Copy static assets
    destination = OUTPUT_DIR / "static"

    if destination.exists():
        shutil.rmtree(destination)

    shutil.copytree(STATIC_DIR, destination)

    print("\nPortfolio built successfully!")
    print(f"Website: {output_file}")
    print(f"Assets:  {destination}")
    print("\nReady for local testing and GitHub Pages.")


if __name__ == "__main__":
    build_portfolio()
