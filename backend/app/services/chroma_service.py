import chromadb
from chromadb.config import Settings
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

class ChromaService:
    def __init__(self, persist_directory="chromadb_store"):
        self.persist_directory = persist_directory
        if not os.path.exists(self.persist_directory):
            os.makedirs(self.persist_directory)
            
        self.client = chromadb.PersistentClient(path=self.persist_directory)
        self.collection = self.client.get_or_create_collection(name="devpod_templates")
        
        # Seed if empty
        if self.collection.count() == 0:
            self.seed_templates()

    def seed_templates(self):
        templates_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "templates")
        if not os.path.exists(templates_dir):
            return

        templates = [
            {"id": "doc_template", "file": "documentation_template.md", "metadata": {"type": "documentation"}},
            {"id": "design_template", "file": "design_template.md", "metadata": {"type": "design"}},
            {"id": "test_template", "file": "test_case_template.md", "metadata": {"type": "test"}},
            {"id": "story_template", "file": "user_story_template.md", "metadata": {"type": "requirement"}}
        ]

        for t in templates:
            file_path = os.path.join(templates_dir, t["file"])
            if os.path.exists(file_path):
                with open(file_path, "r") as f:
                    content = f.read()
                    self.collection.add(
                        documents=[content],
                        metadatas=[t["metadata"]],
                        ids=[t["id"]]
                    )

    def query_templates(self, query_text, n_results=2):
        return self.collection.query(
            query_texts=[query_text],
            n_results=n_results
        )

chroma_service = ChromaService()
