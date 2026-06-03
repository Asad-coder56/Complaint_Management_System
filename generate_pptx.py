import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def set_dark_background(slide):
    """Sets a dark navy blue background for a slide."""
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(10, 25, 47)  # Dark Navy

def add_footer(slide, text="Department of Computer Science | SCMS Development Group"):
    """Adds a footer to the slide."""
    left = Inches(0.5)
    top = Inches(6.8)
    width = Inches(9)
    height = Inches(0.5)
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(10)
    p.font.color.rgb = RGBColor(150, 160, 180)
    p.font.name = 'Calibri'
    p.alignment = PP_ALIGN.CENTER

def create_title_slide(prs, title_text, subtitle_text, dept_text):
    slide_layout = prs.slide_layouts[6] # blank
    slide = prs.slides.add_slide(slide_layout)
    set_dark_background(slide)
    
    # Title
    left = top = Inches(2)
    width = Inches(6); height = Inches(1)
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = RGBColor(255, 255, 255)
    
    # Subtitle
    top = Inches(3.2)
    txBox2 = slide.shapes.add_textbox(left, top, width, height)
    tf2 = txBox2.text_frame
    p2 = tf2.paragraphs[0]
    p2.text = subtitle_text
    p2.font.size = Pt(24)
    p2.font.color.rgb = RGBColor(180, 200, 220)

    # Dept
    top = Inches(4.5)
    txBox3 = slide.shapes.add_textbox(left, top, width, height)
    tf3 = txBox3.text_frame
    p3 = tf3.paragraphs[0]
    p3.text = dept_text
    p3.font.size = Pt(18)
    p3.font.color.rgb = RGBColor(150, 150, 150)
    add_footer(slide)

def create_content_slide(prs, title, content_lines, is_divider=False):
    slide_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(slide_layout)
    
    if is_divider:
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = RGBColor(5, 15, 30) # Darker
    else:
        set_dark_background(slide)
        
    add_footer(slide)

    left = Inches(1)
    top = Inches(0.5) if not is_divider else Inches(3)
    width = Inches(8)
    height = Inches(1)
    
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(36) if not is_divider else Pt(48)
    p.font.bold = True
    p.font.color.rgb = RGBColor(255, 255, 255)
    p.font.name = 'Calibri'
    if is_divider:
        p.alignment = PP_ALIGN.CENTER
        
    if content_lines:
        top_content = Inches(1.5) if not is_divider else Inches(4)
        height_content = Inches(4)
        c_txBox = slide.shapes.add_textbox(left, top_content, width, height_content)
        c_tf = c_txBox.text_frame
        c_tf.word_wrap = True
        
        for idx, line in enumerate(content_lines):
            p = c_tf.add_paragraph() if idx > 0 else c_tf.paragraphs[0]
            p.text = line
            p.font.size = Pt(20) if not is_divider else Pt(24) # Slightly smaller font to fit verbose text
            p.font.color.rgb = RGBColor(230, 230, 230)
            p.font.name = 'Calibri'
            if is_divider:
                p.alignment = PP_ALIGN.CENTER

def main():
    prs = Presentation()
    
    # Slide 1: Title Slide
    create_title_slide(prs, "Smart Complaint Management System", "AI-Based Microservice to Classify, Filter Fakes, and Detect Duplicates Using DL", "Department of Computer Science\nMachine Perception and Visual Intelligence Research Group")
    
    # Slide 2: Our Team
    team = [
        "Group Leader: [Name] - AI Enthusiast, Focus: Deep Learning & NLP Architectures",
        "Group Member 2: [Name] - Backend Engineer, Focus: API Integration & System Security",
        "Group Member 3: [Name] - Data Analyst, Focus: Data Synthesis, Web Scraping & Annotation",
        "Supervisor: [Name] - Assistant Professor & HOD of Computer Science"
    ]
    create_content_slide(prs, "Our Team", team)
    
    # Slide 3: Agenda
    agenda = [
        "01. Introduction - Core AI microservice overview and objectives",
        "02. Problem - Operational bottlenecks prompting an AI overhaul",
        "03. Procedure - Detailed execution pipeline of the deep learning engines",
        "04. Features - Primary modules: Fake Risk, Duplicate Search, Classification",
        "05. Constraints - Token limits and inference speed margins of NLP models",
        "06. Challenges - Navigating synthetic data generation & async overhead",
        "07. Tools & Technologies - Breakdown of the robust ASGI and ML stack",
        "08. Output - Demonstrating the REST endpoint JSON payloads and interfaces",
        "09. Work Forward - System upgrades involving LLMs & CI/CD retraining"
    ]
    create_content_slide(prs, "Agenda", agenda)
    
    # Slide 4: Introduction Divider
    create_content_slide(prs, "Introduction", ["An Intro to the Concept of Our Project"], is_divider=True)
    
    # Slide 5: Background 
    create_content_slide(prs, "Background / Things to Know", [
        "• Modern civic and enterprise endpoints receive massive volumes of raw local text complaints daily.",
        "• Manual processing of unstructured text scales poorly, causing operational lag and unaddressed duplicate crisis reports.",
        "• State-of-the-art Deep Learning models (specifically Transformers) can autonomously intercept, comprehend, and route data instantaneously."
    ])
    
    # Slide 6: Key Concept
    create_content_slide(prs, "Key Concept: Semantic Dense Embeddings", [
        "Instead of matching exact keywords, our engine leverages 'Sentence Transformers' to map language dynamically.",
        "Sentences are translated into continuous mathematical arrays (vectors) representing contextual intent.",
        "This means phrases like 'Water pipe burst' and 'Street is flooded' map to incredibly similar coordinates in high-dimensional vector space."
    ])
    
    # Slide 7: Advanced Approaches
    create_content_slide(prs, "Advanced Approaches", [
        "We bypassed SQL 'LIKE' queries completely for search. We utilized:",
        "- FAISS (Facebook AI Similarity Search): Creating an inverted RAM index that enables calculating cosine distances across millions of vectors in roughly 20-30ms.",
        "- HuggingFace Transformers (all-MiniLM-L6-v2): For lightweight yet powerful semantic feature extraction before piping into classifiers."
    ])
    
    # Slide 8: Problems Divider
    create_content_slide(prs, "Problems", ["Defining the Core Issues Hindering Complaint Management"], is_divider=True)
    
    # Slide 9: 4 Problem Cards
    create_content_slide(prs, "Problem Overview (4 Key Vulnerabilities)", [
        "1. Spam Amplification – Fake/bot complaints constantly distorting physical operational focus and queues.",
        "2. Wasted Redundancy – Multiple citizens organically reporting the exact same local anomaly, causing overlapping efforts.",
        "3. Routing Bottlenecks – Complex paragraphs misread by manual reviewers, routing to incorrect departments.",
        "4. Inelastic Scalability – Human operators drastically failing to process sudden massive bursts of civic reports (surges)."
    ])
    
    # Slide 10: Smart Solution
    create_content_slide(prs, "Smart Solution", [
        "We developed a standalone, asynchronous AI Microservice designed to automate critical text triage globally.",
        "- By accepting a simple HTTP POST request, the pipeline intelligently predicts a fake probability score, fetches an array of matching past incidents, and enforces the optimal department category."
    ])
    
    # Slide 11: Procedure
    create_content_slide(prs, "Procedure", [
        "1. User/Platform submits raw text complaint JSON.",
        "2. Enterprise API Gateway securely routes request to the internal ML Microservice.",
        "3. Transformer model securely extracts a multi-dimensional semantic vector.",
        "4. TensorFlow Dense Neural Network analyzes linguistic features for Fake/Real confidence.",
        "5. FAISS RAM-Index resolves the L2 Distance to find Top-K previously logged incidents.",
        "6. ML Classifier evaluates the feature vector to determine the most relevant structural department.",
        "7. Enriched metadata response is served back to the requesting client app."
    ])
    
    # Slide 12: Features 
    create_content_slide(prs, "Features", [
        "01. Automated Spam Analysis: Dynamically scores text from 0-100%, translating numeric bounds into visual risk alerts.",
        "02. Contextual Duplication Index: Evaluates absolute intent context, exposing redundant clusters instantly without explicit taxonomy.",
        "03. Autonomous Triaging: Employs continuous classification logic resolving direct mappings to regional departments."
    ])
    
    # Slide 13: Constraints
    create_content_slide(prs, "Constraints", [
        "• Input Token Limits: Transformer embedding architectures natively cap input sizes per sequence (max 512 tokens), risking data truncation.",
        "• Initial Inference Drag: Bootstrapping large TF-Keras weights into GPU/CPU memory introduces severe cold-start latency.",
        "• Historical Dependency: The duplication system's accuracy is directly tied to the density and freshness of the pre-populated FAISS reference tree."
    ])
    
    # Slide 14: Challenges Divider
    create_content_slide(prs, "Challenges", ["Challenges We Faced during Development"], is_divider=True)
    
    # Slide 15: Challenges Overview
    create_content_slide(prs, "Challenges Overview", [
        "01. Dataset Acquisition (Sourcing localized textual anomalies)",
        "02. Model Tuning (Harmonizing precision with computational ceilings)",
        "03. Async Deployment (Preventing ASGI thread-blocking with bulky models)"
    ])
    
    # Slide 16: Challenge Detail 1
    create_content_slide(prs, "Challenge 01: Dataset Acquisition & Simulation", [
        "Finding open-source, culturally aligned datasets detailing organic urban/local complaints is incredibly rare due to privacy blocks.",
        "We innovated by developing a highly dynamic python synthesis script utilizing the 'Faker' library to meticulously mass-generate and annotate complaint anomalies."
    ])
    
    # Slide 17: Challenge Detail 2
    create_content_slide(prs, "Challenge 02: Model Precision vs Overhead", [
        "Standard classification pipelines (TF-IDF combined with SVMs) completely lost the crucial semantics required for duplication checking.",
        "Transitioning to deep Sentence Transformers maximized prediction accuracy but spiked RAM consumption significantly. We overcame this by compiling optimized '.index' artifacts."
    ])
    
    # Slide 18: Challenge Detail 3
    create_content_slide(prs, "Challenge 03: Deployment as an API", [
        "Wrapping a heavy TensorFlow neural network closely alongside a live FAISS tree inside a single microservice created heavy IO blocks.",
        "We solved this by instantiating models globally during the FastAPI asyncio boot-sequence (via uvicorn), guaranteeing the endpoints execute purely from pre-warmed memory."
    ])
    
    # Slide 19: Why We Selected Fast API & TF
    create_content_slide(prs, "Why We Selected FastAPI & TensorFlow", [
        "• FastAPI: Unparalleled asynchronous (ASGI) support preventing ML calculation blockage; auto-generates schemas via Pydantic.",
        "• TensorFlow / tf-keras: Granted seamless layer building for deep neural networks, offering a superior export/import model layout.",
        "• Sentence-Transformers: Outperformed all localized WordEmbedding variants for dynamic sentence context mapping."
    ])
    
    # Slide 20: Deployment
    create_content_slide(prs, "Deployment Configuration", [
        "• Hosted strictly as an encapsulated microservice exposing targeted REST endpoints on a dedicated port.",
        "• Cross-Origin Resource Sharing (CORS) perfectly configured to authorize the internal platform while rejecting external script access.",
        "• Complete computational isolation of heavy ML dependencies (Transformers, Torch, TF) from the primary Web CRUD application."
    ])
    
    # Slide 21: Key Algorithm / Model Used
    create_content_slide(prs, "Key Algorithm: High-Speed Indexing (FAISS)", [
        "The system generates dense continuous arrays representing text intent.",
        "Rather than doing iterative database searches (O(N) time complexity), 'Facebook AI Similarity Search' stores them via an inverted file system.",
        "It applies L2 spatial distance rules to pluck the exact K-nearest context vectors almost instantaneously."
    ])
    
    # Slide 22: Algorithm Detail Continued
    create_content_slide(prs, "Algorithm Detail: Feed-Forward NN Predictions", [
        "For fake detection, we architected multi-layer dense pipelines resolving into a single 'sigmoid' output mapping between 0.0 and 1.0.",
        "The subsequent endpoint logic maps this tensor probability securely:",
        " • Fake Risk < 30% = Low (Green), < 60% = Med (Yellow), > 60% = High Risk (Red/Alert)."
    ])
    
    # Slide 23: System Architecture / Implementation
    create_content_slide(prs, "System Implementation Architecture", [
        "[ Client Interface ]  → User typing localized complaint (React)",
        "                 ↓",
        "[ Main Gateway API ]  → Primary Node server mapping to DB",
        "                 ↓ (Internal JSON POST)",
        "[ AI Microservice @ Port 8000 ] → Validates Pydantic Request Schema",
        "                 ↓",
        "[ Inference Engine ] → Accesses (.pkl, .index, tf models) to formulate prediction."
    ])
    
    # Slide 24: Output Divider
    create_content_slide(prs, "Output", ["Interface and Result of Our Project"], is_divider=True)
    
    # Slide 25: App Interfaces Overview
    create_content_slide(prs, "App Interfaces Overview", ["(Visual Section Break - To insert platform UI screenshots into PPT)"])
    
    # Slide 26: Main Feature Interface
    create_content_slide(prs, "Main Feature Interface", [
        "User Activity: Administrator views the complaint triage dashboard while standard App users push complex text queries live.",
        "System Output: The platform natively renders risk thresholds (Red/Green Badges) directly embedded into the UI, dynamically stacking cards of 'Top 5 Matching' previous reports via the AI service."
    ])
    
    # Slide 27: Demo Slide
    create_content_slide(prs, "System Demonstration", [
        "01. Web Dashboard Analytics: Simulating batch ingestion routes detailing how massive text dumps classify autonomously and simultaneously.",
        "02. Mobile Typing Polling: Showcasing real-time asynchronous endpoint latency, proactively catching duplicate attempts visually while the user is actively typing."
    ])
    
    # Slide 28: Tools Divider
    create_content_slide(prs, "Tools & Technologies", ["Python 3.10+, FastAPI ASGI, TensorFlow / Keras\nScikit-learn, FAISS-CPU, HuggingFace Transformers, Uvicorn"], is_divider=True)
    
    # Slide 29: Future Work
    create_content_slide(prs, "Future Work", [
        "• LLM Chat Summarization: Incorporating local LLM agents to scan duplicate clusters and draft generalized resolution responses.",
        "• Localized Model Tuning: Progressing tokenizers strictly through regional dataset (Urdu/Roman-Urdu) structures to increase native accuracy.",
        "• Automated CI/CD Indexing: Creating background event wrappers to automatically re-compile and save the FAISS semantic trees nightly."
    ])
    
    # Slide 30: Additional Work
    create_content_slide(prs, "Additional Work", [
        "1. Script Open Sourcing: Refined the pipeline training suites (train_fake_tf.py) enabling developers to rapidly program custom text corpus endpoints.",
        "2. Seamless Extensibility: Designed the FastAPI wrapper uniquely decoupled, allowing external domains to hook into the AI analysis securely."
    ])
    
    # Slide 31: Acknowledgment
    create_content_slide(prs, "Acknowledgment", [
        "We bow our heads to Almighty Allah for the boundless strength and perseverance required.",
        "Our absolute deepest gratitude to our Supervisor [Name], Assistant Professor & HOD of CS for unyielding conceptual framework guidance.",
        "Special appreciation to the Machine Perception and Visual Intelligence Research Group for continuous ideological support."
    ])
    
    # Slide 32: Connect & Q/A
    create_content_slide(prs, "Thank You! / JAZAKALLAH", [
        "Questions & Critical Feedback?",
        "",
        "Connect with us directly:",
        "GitHub Ecosystem: github.com/[username]",
        "Research Collective: Machine Perception & Visual Intelligence Lab"
    ])
    
    prs.save('FYP_II_Presentation_Detailed.pptx')
    print("Presentation generated successfully at FYP_II_Presentation_Detailed.pptx")
if __name__ == '__main__':
    main()
