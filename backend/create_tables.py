"""
Script to create all PostgreSQL tables for DevPod.
Run from: D:/Projects/Devpod/backend
"""
import sys
import os

# Add paths
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Import ALL models so SQLAlchemy's metadata knows about them
from backend.app.database import Base, engine
from backend.app.models import user, request_log, project, artifact, setting, system_log

print("Connecting to PostgreSQL...")
print(f"Engine URL: {engine.url}")

try:
    Base.metadata.drop_all(bind=engine)
    print("Dropped all existing tables.")
except Exception as e:
    print(f"Drop failed (may not exist yet): {e}")

try:
    Base.metadata.create_all(bind=engine)
    print("\n✅ All tables created successfully!")
    
    # Verify
    from sqlalchemy import inspect
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    print(f"\nTables in database: {tables}")
    
except Exception as e:
    print(f"\n❌ Error creating tables: {e}")
    import traceback
    traceback.print_exc()
