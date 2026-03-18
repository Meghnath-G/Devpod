from crewai import Agent, Task, Crew, Process
from typing import List, Optional
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))
from backend.app.utils.llm_wrapper import GeminiChatWrapper
from backend.app.services.chroma_service import chroma_service

# Initialize LLM
llm = GeminiChatWrapper(model_name="gemini-1.5-pro")

class DevPodAgents:
    def ba_agent(self) -> Agent:
        return Agent(
            role="Business Analyst",
            goal="Extract precise requirements and create detailed user stories from the user's prompt.",
            backstory="You are an expert at understanding user needs and translating them into technical requirements.",
            llm=llm,
            verbose=True,
            allow_delegation=False
        )

    def design_agent(self) -> Agent:
        return Agent(
            role="System Designer",
            goal="Create a robust technical design and architecture based on requirements.",
            backstory="You are an expert software architect with a deep understanding of design patterns and system scalability.",
            llm=llm,
            verbose=True,
            allow_delegation=False
        )

    def developer_agent(self) -> Agent:
        return Agent(
            role="Senior Developer",
            goal="Implement clean, efficient, and well-documented code based on the technical design.",
            backstory="You are a polyglot developer who writes production-grade code in various languages and frameworks.",
            llm=llm,
            verbose=True,
            allow_delegation=False
        )

    def tester_agent(self) -> Agent:
        return Agent(
            role="Quality Assurance Engineer",
            goal="Write comprehensive unit tests and ensure the code meets all requirements.",
            backstory="You are a meticulous tester who focuses on edge cases and code reliability.",
            llm=llm,
            verbose=True,
            allow_delegation=False
        )

    def lead_agent(self) -> Agent:
        return Agent(
            role="Project Lead",
            goal="Orchestrate the development process and ensure the final output is high-quality.",
            backstory="You are an experienced technical leader who ensures projects are delivered with excellence.",
            llm=llm,
            verbose=True,
            allow_delegation=True
        )

# Initialize Agents
agents = DevPodAgents()

def run_ba_task(prompt: str):
    # Retrieve template context
    templates = chroma_service.query_templates("user story requirement", n_results=1)
    context = templates["documents"][0][0] if templates["documents"] else ""
    
    agent = agents.ba_agent()
    task = Task(
        description=f"Analyze the following user prompt and generate detailed user stories with acceptance criteria:\n\nUser Prompt: {prompt}\n\nUse this template if helpful:\n{context}",
        expected_output="A list of detailed user stories in Markdown format.",
        agent=agent
    )
    crew = Crew(agents=[agent], tasks=[task], verbose=True)
    return crew.kickoff()

def run_design_task(requirements: str):
    templates = chroma_service.query_templates("technical design architecture", n_results=1)
    context = templates["documents"][0][0] if templates["documents"] else ""
    
    agent = agents.design_agent()
    task = Task(
        description=f"Based on these requirements, create a comprehensive technical design document including architecture and component breakdown:\n\nRequirements:\n{requirements}\n\nUse this template if helpful:\n{context}",
        expected_output="A technical design document in Markdown format.",
        agent=agent
    )
    crew = Crew(agents=[agent], tasks=[task], verbose=True)
    return crew.kickoff()

def run_developer_task(design: str, language: str = "python", framework: str = "None"):
    agent = agents.developer_agent()
    task = Task(
        description=f"Implement the following design in {language} using {framework} framework. Write only the code block:\n\nDesign:\n{design}",
        expected_output=f"A complete, working {language} code implementation.",
        agent=agent
    )
    crew = Crew(agents=[agent], tasks=[task], verbose=True)
    return crew.kickoff()

def run_tester_task(code: str, language: str = "python"):
    templates = chroma_service.query_templates("unit test cases", n_results=1)
    context = templates["documents"][0][0] if templates["documents"] else ""
    
    agent = agents.tester_agent()
    task = Task(
        description=f"Write comprehensive unit tests for the following code in {language}:\n\nCode:\n{code}\n\nUse this template if helpful:\n{context}",
        expected_output=f"A suite of unit tests for the provided code.",
        agent=agent
    )
    crew = Crew(agents=[agent], tasks=[task], verbose=True)
    return crew.kickoff()

def run_lead_task(input_data: str):
    agent = agents.lead_agent()
    task = Task(
        description=f"Review the following development artifacts and provide a final summary or consolidate the work:\n\nArtifacts:\n{input_data}",
        expected_output="A final project summary or consolidated output.",
        agent=agent
    )
    # The lead can delegate if needed in a more complex setup
    crew = Crew(agents=[agent, agents.ba_agent(), agents.developer_agent()], tasks=[task], verbose=True)
    return crew.kickoff()
