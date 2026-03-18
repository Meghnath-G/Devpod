import sys
import os
import random
from datetime import datetime, timedelta

sys.path.append(os.path.dirname(os.path.dirname(__file__)))
from backend.app.database import SessionLocal, Base, engine
from backend.app.models.user import User, UserRole
from backend.app.models.request_log import RequestLog, ExecutionMode, RequestStatus
from backend.app.utils.security import get_password_hash

# Create tables
Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()
    
    # 1. Check/Create User
    user = db.query(User).filter(User.email == "test@devpod.local").first()
    if not user:
        user = User(
            full_name="Test User",
            email="test@devpod.local",
            password_hash=get_password_hash("password123"),
            role=UserRole.admin
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        print(f"Created user: {user.email}")
        
    # 2. Setup mock requests for Dashboard
    existing = db.query(RequestLog).filter(RequestLog.user_id == user.id).count()
    if existing == 0:
        tasks = ["Implement JWT Auth Loop", "Fix Null Pointer Exception", "React useEffect Optimization", "Unit Test Generation", "PostgreSQL Indexing Strategy", "Drizzle Schema Definition"]
        langs = ["PYTHON", "JAVA", "TYPESCRIPT", "GO", "SQL", "TYPESCRIPT"]
        models = ["OpenAI GPT-4o", "DeepSeek Coder V2", "OpenAI GPT-4 Turbo", "Gemini 1.5 Pro", "OpenAI GPT-3.5", "DeepSeek Coder Lite"]
        
        logs = []
        for i in range(15):
            logs.append(
                RequestLog(
                    user_id=user.id,
                    prompt=f"Test prompt {i}",
                    task_type=random.choice(tasks),
                    language=random.choice(langs),
                    model_used=random.choice(models),
                    execution_mode=ExecutionMode.cloud,
                    tokens_generated=random.randint(500, 4500),
                    response_time=round(random.uniform(0.5, 5.0), 2),
                    status=random.choice(list(RequestStatus)),
                    created_at=datetime.utcnow() - timedelta(hours=i*2)
                )
            )
        db.add_all(logs)
        db.commit()
        print(f"Created {len(logs)} mock request logs.")
    else:
        print("Mock logs already exist.")
        
    db.close()

if __name__ == "__main__":
    seed()
