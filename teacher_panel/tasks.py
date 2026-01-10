# teacher_panel/tasks.py
from django.db import transaction
from django.utils import timezone
from admin_panel.models import Question
from concurrent.futures import ThreadPoolExecutor
import threading
import logging
from transformers import pipeline

logger = logging.getLogger(__name__)

sentiment_analyzer = pipeline("sentiment-analysis")
classifier = pipeline("zero-shot-classification")
CANDIDATE_LABELS = [
    "Teaching Methodology",
    "Course Content", 
    "Infrastructure Issues",
    "General Inquiry"
]

def analyze_sentiment(comments):
    """Analyze sentiment of multiple comments"""
    if not comments:
        return None
    
    try:
        results = sentiment_analyzer(comments)
        positive_count = sum(1 for r in results if r['label'] == 'POSITIVE')
        sentiment_score = positive_count / len(results)
        
        return {
            'label': 'POSITIVE' if sentiment_score >= 0.5 else 'NEGATIVE',
            'score': sentiment_score
        }
    except Exception as e:
        logger.error(f"Sentiment analysis failed: {str(e)}")
        return None

def classify_category(comments):
    """Classify feedback category"""
    if not comments:
        return None
    
    try:
        combined_text = " ".join(comments)[:1000]  
        result = classifier(combined_text, CANDIDATE_LABELS)
        return result['labels'][0] 
    except Exception as e:
        logger.error(f"Category classification failed: {str(e)}")
        return None

def generate_summary(comments):
    """Generate meaningful summary from comments"""
    if not comments:
        return "No feedback comments available"
    
    teaching_aspects = {
        "Clarity": {"keywords": ["clear", "explain", "understand"], "examples": []},
        "Pacing": {"keywords": ["fast", "slow", "pace"], "examples": []},
        "Examples": {"keywords": ["example", "case study", "practical"], "examples": []},
        "Engagement": {"keywords": ["interesting", "engaging", "boring"], "examples": []}
    }
    
    suggestions = []
    positive_comments = []
    negative_comments = []

    for comment in comments:
        comment_lower = comment.lower()
        
        
        for aspect, data in teaching_aspects.items():
            for keyword in data["keywords"]:
                if keyword in comment_lower:
                    sentences = comment.split('.')
                    for sentence in sentences:
                        if keyword in sentence.lower():
                            clean_sentence = sentence.strip()
                            if clean_sentence and clean_sentence not in data["examples"]:
                                data["examples"].append(clean_sentence)
                                break
        
        if any(word in comment_lower for word in ["good", "great", "excellent", "helpful"]):
            positive_comments.append(comment)
        elif any(word in comment_lower for word in ["improve", "would help", "could", "suggest"]):
            suggestions.append(comment)
        elif any(word in comment_lower for word in ["bad", "poor", "confusing"]):
            negative_comments.append(comment)

    
    summary_parts = []
    
    
    positive_aspects = [k for k,v in teaching_aspects.items() if v["examples"]]
    if positive_aspects:
        summary_parts.append(f"Students appreciated the {', '.join(positive_aspects).lower()}")
        for aspect in positive_aspects[:2]:  
            if teaching_aspects[aspect]["examples"]:
                example = teaching_aspects[aspect]["examples"][0]
                summary_parts.append(f"e.g. '{example}'")

    # Suggestions
    if suggestions:
        clean_suggestion = suggestions[0].split('.')[0].strip()
        summary_parts.append(f"Suggestions include: {clean_suggestion}")

    # Negative aspects
    if negative_comments:
        clean_negative = negative_comments[0].split('.')[0].strip()
        summary_parts.append(f"Some concerns: {clean_negative}")

    
    summary = ". ".join(summary_parts) + "."
    
    
    max_length = 500
    if len(summary) > max_length:
        summary = summary[:max_length].rsplit('.', 1)[0] + '...'
    
    return summary if summary_parts else "General feedback received"

def update_question_analysis(question_id):
    """Complete analysis update for a question"""
    try:
        question = Question.objects.get(id=question_id)
        responses = question.studentresponse_set.all()
        comments = [resp.comment for resp in responses if resp.comment and resp.comment.strip()]
        
        if comments:
            question.summary = generate_summary(comments)
            question.sentiment_analysis = analyze_sentiment(comments)
            question.category = classify_category(comments)
        else:
            question.summary = "No comments available"
            question.sentiment_analysis = None
            question.category = None
            
        question.summary_updated_at = timezone.now()
        question.save()
        logger.info(f"Updated analysis for Q{question_id}")
        
    except Exception as e:
        logger.error(f"Error in analysis for Q{question_id}: {str(e)}")


executor = ThreadPoolExecutor(max_workers=4)

def background_update_question_analysis(question_id):
    """Submit analysis task to thread pool"""
    executor.submit(update_question_analysis, question_id)