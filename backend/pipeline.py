import os
import torch
from torchvision import transforms
from PIL import Image
from collections import Counter
from transformers import CLIPProcessor, CLIPModel, BartTokenizer, BartForConditionalGeneration
import cv2
from tqdm import tqdm
import json
import mimetypes

# ==========================================
# 1. CONFIGURATION & LABELS
# ==========================================
model_path = "clip_crime_classifier1.pt"
frames_dir = "frames"
device = "cuda" if torch.cuda.is_available() else "cpu"

crime_labels = [
    "robbery", "explosion", "shoplifting",
    "shooting", "fight", "normal action"
]

evidence_labels = [
    "Fire", "Spread", "Explosion", "Intensity", "Catches", "Flames", "Smoke", "Blast", "Plume",
    "Expanding", "Bright", "Aftermath", "Damage", "Evacuating", "Debris", "Shockwave", "Scorch marks",
    "Crater", "Fragmentation", "Collapsed structure", "Burnt vehicles", "Broken windows",
    "Charred", "Rubble", "Displaced objects", "Secondary fires", "Shrapnel", "Scattered fragments",
    "Shattered glass", "Fireball", "Mushroom cloud", "Heatwave", "Ground vibration",
    "Severe structural damage", "Blown-out windows",
    "Collide", "Swing", "Stumbles", "Lifts", "Push", "Drags", "Exchange", "Dodges", "Kicks",
    "Resist", "Grapple", "Swings", "Break", "Surges", "Sprawling", "Falls", "Crashes", "Escalates",
    "Grabs", "Collapse", "Scuffle", "Punches", "Hits", "Slaps", "Throws", "Wrestles", "Strikes",
    "Headlock", "Tackle", "Pulling hair", "Choke", "Knockdown", "Punch exchange", "Blow", "Counter",
    "Block", "Uppercut", "Jab", "Kick to body", "Ground struggle", "Brawl", "Melee", "Beat",
    "Threatening", "Handgun", "Shoots", "Point", "Aimed", "Shouting", "Stolen",
    "Hoodie", "Demands", "Gunman", "Demand", "Collecting", "Approaches", "Pulls",
    "Reaches", "Holding", "Restraining", "Steps", "Exits", "Escapes", "Helmeted", "Masked",
    "Observing", "Plotting", "Knife", "Bag of cash", "Cash register", "Loot", "Hostage",
    "Forced", "Intimidate", "Cash", "Jewelry", "Smash", "Threat", "Hands up",
    "Covering face", "Break-in", "Smash-and-grab", "Looting", "Fleeing", "Tied up", "Blindfold",
    "Struggle", "Aggressive", "Violence", "Bleeding", "Tackled",
    "Restrains", "Bottle", "Locked", "Punch", "Struck", "Blocked", "Kick",
    "Hitting", "Thrown", "Slapped", "Punched", "Beaten", "Bruised",
    "Knocked down", "Immobilize", "Blunt weapon", "Stabbed", "Kicked on ground", "Hair pulling",
    "Knee strike", "Face punch", "Slamming", "Dragged", "Victim screaming", "Defensive posture",
    "Holding wounds", "Shooting", "Assailant", "Aim", "Armed", "Shot", "Aiming", "Raised",
    "Motionless", "Lies", "Struggles", "Disperses", "Gasping", "Shock", "Wounded", 
    "Taking cover", "Bullet holes", "Gunfire", "Shell casing", "Trigger pull",
    "Firearm", "Reloading", "Rapid shots", "Panic", "Crowd running", "Screams",
    "Covering head", "Hit", "Downed", "Blood stains", "Emergency response", "Sirens",
    "Pistol", "Rifle", "Shotgun", "Automatic weapon", "Revolver", "Bullet",
    "Magazine", "Ammunition",
    "Participant", "Shouts", "Frozen", "Intruder", "Grappling", "Constant", "Attempting", 
    "Clear", "Curves", "Gather", "Igniting", "Discussion", "Uncovered", "Suspicious",
    "Discussions", "Consistent", "Clustered", "Broken", "Opening", "Enclosed", "Illuminated", "Interacting",
    "Gestures", "Empty", "Aligning", "Reached", "Warzone", "Accelerates", "Stabilizes",
    "Shove", "Enters", "Smooth", "Continues", "Figure", "Persists", "Shifting", "Discusses",
    "Walking", "Standing", "Sitting", "Talking", "Laughing", "Smiling", "Waving", "Greeting", "Browsing",
    "Shopping", "Looking around", "Passing by", "Waiting", "Checking phone", "Holding bags", "Carrying items"
]

# ==========================================
# 2. HELPER FUNCTIONS
# ==========================================
def load_clip_model(path):
    model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
    processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
    if os.path.exists(path):
        state_dict = torch.load(path, map_location=device, weights_only=False)
        model.load_state_dict(state_dict, strict=False)
    else:
        print(f"⚠️ Warning: Custom model '{path}' not found. Using base CLIP model.")
    model = model.to(device).eval()
    return model, processor

def extract_frames(video_path, output_folder, fps=1, max_frames=30):
    if os.path.exists(output_folder):
        for file in os.listdir(output_folder):
            if file.endswith(".jpg"):
                os.remove(os.path.join(output_folder, file))
    else:
        os.makedirs(output_folder)

    cap = cv2.VideoCapture(video_path)
    count = 0
    saved = 0
    original_fps = cap.get(cv2.CAP_PROP_FPS)
    frame_interval = int(original_fps // fps) if fps > 0 else 30

    while cap.isOpened() and saved < max_frames:
        ret, frame = cap.read()
        if not ret:
            break
        if count % frame_interval == 0:
            frame_path = os.path.join(output_folder, f"frame_{saved:03}.jpg")
            cv2.imwrite(frame_path, frame)
            saved += 1
        count += 1
    cap.release()

def classify_image(model, processor, image_path, labels, top_k=3):
    image = Image.open(image_path).convert("RGB")
    inputs = processor(text=labels, images=image, return_tensors="pt", padding=True).to(device)
    with torch.no_grad():
        outputs = model(**inputs)
        logits_per_image = outputs.logits_per_image.softmax(dim=1)
    probs = logits_per_image[0].cpu().tolist()
    label_probs = list(zip(labels, probs))
    label_probs.sort(key=lambda x: x[1], reverse=True)
    return label_probs[:top_k]

def load_generalized_captions(path):
    if not os.path.exists(path):
        print(f"⚠️ Warning: Captions file '{path}' not found. Generating default captions.")
        return ["A crime is happening.", "Normal everyday activities."]
    with open(path, "r") as f:
        captions = [line.strip() for line in f if line.strip()]
    return captions

def select_top_caption(model, processor, image_path, captions):
    image = Image.open(image_path).convert("RGB")
    # Batch process in chunks to avoid memory errors if caption list is huge
    chunk_size = 50
    best_caption = captions[0]
    highest_prob = 0.0
    
    for i in range(0, len(captions), chunk_size):
        chunk = captions[i:i + chunk_size]
        inputs = processor(text=chunk, images=image, return_tensors="pt", padding=True, truncation=True).to(device)
        with torch.no_grad():
            outputs = model(**inputs)
            probs = outputs.logits_per_image.softmax(dim=1)[0]
        
        max_prob_idx = torch.argmax(probs).item()
        if probs[max_prob_idx].item() > highest_prob:
            highest_prob = probs[max_prob_idx].item()
            best_caption = chunk[max_prob_idx]
            
    return best_caption

# ==========================================
# 3. GLOBAL MODEL WARM-UP (THE SPEED HACK)
# ==========================================
print("🚀 Warming up AI Models (This takes a minute, but makes analysis super fast)...")

# 1. Load CLIP globally
clip_model, clip_processor = load_clip_model(model_path)

# 2. Load BART globally
summarizer = BartForConditionalGeneration.from_pretrained("facebook/bart-large-cnn").to(device)
tokenizer = BartTokenizer.from_pretrained("facebook/bart-large-cnn")

# 3. Load Captions globally
generalized_captions = load_generalized_captions("generalized_captions_generalized.txt")

print("✅ Models warmed up and ready to go! Waiting for React frontend...")

# ==========================================
# 4. CORE PIPELINE FUNCTIONS
# ==========================================
def summarize_captions(captions, max_length=150, min_length=10):
    input_text = " ".join(list(set(captions)))
    print(f"📝 Text to summarize: {input_text}")
    
    inputs = tokenizer.encode(input_text, return_tensors="pt", max_length=1024, truncation=True).to(device)
    
    print("🧠 Generating summary...")
    summary_ids = summarizer.generate(inputs, max_length=max_length, min_length=min_length, num_beams=2, early_stopping=True)
    
    return tokenizer.decode(summary_ids[0], skip_special_tokens=True)

def analyze_image(image_path):
    print("🔍 Classifying crime type...")
    crime_pred = classify_image(clip_model, clip_processor, image_path, crime_labels, top_k=1)
    
    print("🔎 Hunting for evidence...")
    evidence_pred = classify_image(clip_model, clip_processor, image_path, evidence_labels, top_k=3)
    
    print("📸 Finding the best scene caption...")
    best_caption = select_top_caption(clip_model, clip_processor, image_path, generalized_captions)

    print("🧠 Summarizing...")
    summary = summarize_captions([best_caption])
    
    print("✅ Image Analysis Complete!")
    return {
        "crime": crime_pred[0][0],
        "evidence": [e[0] for e in evidence_pred],
        "final_summary": summary
    }

def analyze_video(video_path):
    print(f"⏳ Extracting frames from {video_path}...")
    extract_frames(video_path, frames_dir)

    frame_paths = sorted([os.path.join(frames_dir, f) for f in os.listdir(frames_dir) if f.endswith(".jpg")])
    crime_votes = []
    evidence_counter = Counter()
    selected_captions = []

    print(f"🔍 Analyzing {len(frame_paths)} frames...")
    for frame in tqdm(frame_paths):
        crime_pred = classify_image(clip_model, clip_processor, frame, crime_labels, top_k=1)
        crime_votes.append(crime_pred[0][0])

        evidence_pred = classify_image(clip_model, clip_processor, frame, evidence_labels, top_k=3)
        for ev, _ in evidence_pred:
            evidence_counter[ev] += 1

        best_caption = select_top_caption(clip_model, clip_processor, frame, generalized_captions)
        selected_captions.append(best_caption)

    final_crime = Counter(crime_votes).most_common(1)[0][0]
    top_evidences = evidence_counter.most_common(10)
    
    print("🧠 Summarizing video narrative...")
    story_summary = summarize_captions(selected_captions)

    print("✅ Video Analysis Complete!")
    return {
        "crime": final_crime,
        "evidence": [ev[0] for ev in top_evidences],
        "final_summary": story_summary
    }

def analyze_media(path):
    ext = os.path.splitext(path)[1].lower()
    
    image_exts = ['.jpg', '.jpeg', '.png', '.bmp', '.webp']
    video_exts = ['.mp4', '.avi', '.mov', '.mkv', '.webm']

    if ext in image_exts:
        return analyze_image(path)
    elif ext in video_exts:
        return analyze_video(path)
    else:
        mime_type, _ = mimetypes.guess_type(path)
        if mime_type and mime_type.startswith("image"):
            return analyze_image(path)
        elif mime_type and mime_type.startswith("video"):
            return analyze_video(path)
        else:
            raise ValueError(f"Unsupported file type for file: {path}. Please upload a standard image or video format.")