import os
from pathlib import Path
from time import sleep
from dotenv import load_dotenv
from groq import Groq
import re
load_dotenv()
my_api_key = os.getenv("GROQ_API_KEY") 

if not my_api_key:
    raise ValueError("api error")

client = Groq(api_key = my_api_key)

model = "openai/gpt-oss-120b"

#tools
def get_product_price(product):
    if product == 'iPhone 17':
        return 1000
    elif product == "iphoen15":
        return 500
    else:
        return 0
def calculator(expression):
    try:
        return eval(expression) 
    except:
        return "calc error!"  


tools  ={
    "get_product_price": get_product_price,
    "calculator": calculator
}  

system_prompt = """
You are a shopping assistant.

You have these tools:

get_product_price(product)
calculator(expression)
Action

Format :
Thought:
Action:

when finished:

Final Answer: your answer
"""