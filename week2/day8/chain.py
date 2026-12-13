import os
from pathlib import Path
from dotenv import load_dotenv
from groq import Groq
load_dotenv()

my_api_key = os.getenv("GROQ_API_KEY") 
if not my_api_key:
    raise ValueError("api error")

client = Groq(api_key = my_api_key) 
model = "openai/gpt-oss-120b"

JD="""
We are hiring a Backend Python Developer.

Requirements:
- 3+ years of experience in Python development
- Experience with Django or Flask
- Knowledge of RESTful APIs
- Familiarity with database design and management
"""

RESUME = """
Name: John Doe

Experience:
3years of experience in Python development, working with Django and Flask frameworks. Developed and maintained RESTful APIs for various applications. Proficient in database design and management, including SQL and NoSQL databases.

Skills:
Python, FastAPI,MYsql, PostgreSQL, MongoDB, RESTful API development, Django, Flask, Git, Docker.

Projects:
Built a food deliver backend using
Fastapi and Mysql.

Deployed applications using Docker.
"""

def ask_llm(system_prompt,user_prompt) :
    sys_msg= {
        "role": "system", 
        "content": system_prompt
    }
    user_msg= {
        "role": "user", 
        "content": user_prompt
    }
    messages=[sys_msg,user_msg]
    response = client.chat(model=model, messages=messages)
    answer = response['choices'][0]['message']['content']
    return answer