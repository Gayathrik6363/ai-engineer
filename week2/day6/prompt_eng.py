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

def llm_ans(prompt):
    message={
        "role":"user",
        "content":prompt
    }
    messages=[message]
    response = client.chat.completions.create(model=model, messages=messages)
    ans=response.choices[0].message.content
    return ans


bad_prompt = """

Classify this
#ROLE:
You are a support assistant at a laptop company
#TASK:
You have to classify the issue in a category
This is a user complaint:
my laptop is not working
#CONSTRAINT:
You have to classify the issue in one of three categories namely billing,technical,return
#OUTPUT FORMAT:
Answer should be in one word only .The one word should be one of the categories given in constraints
This is a user complaint:
My Laptop is not working
"""
print(llm_ans(bad_prompt))
