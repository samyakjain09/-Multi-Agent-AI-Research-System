from langchain.tools import tool
import requests
from bs4 import BeautifulSoup
from tavily import TavilyClient
import os
from dotenv import load_dotenv
load_dotenv()
from rich import print
tavily = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

@tool
def web_search(query:str) -> str:
    """
    Perform a web search using Tavily API and return the top result.
    """
    result = tavily.search(query=query,max_results=5)
    out=[]
    for r in result['results']:
        out.append(
            f"Title: {r['title']}\nURL: {r['url']}\nSnippet: {r['content'][300:500]}\n"
        )
    return "\n---\n".join(out)

@tool
def web_scrape(url:str) -> str:
    """
    Scrape the content of a webpage and return the text.
    """
    try:
        response = requests.get(url,timeout=10,headers={'User-Agent': 'Mozilla/5.0'})
        soup = BeautifulSoup(response.text, 'html.parser')
        for tag in soup(['script', 'style', 'header', 'footer', 'nav', 'aside']):
            tag.decompose()
        return soup.get_text(separator=' ', strip=True)[:3000]  # Return first 3000 characters
    except Exception as e:
        return f"Error scraping the webpage: {str(e)}"  
    