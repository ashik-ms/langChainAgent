
# 🚀 AI Agent Chatbot with Advanced Tool Use and Streaming

## 🌟 Project Overview

This project delivers a **sophisticated, production-ready AI agent chat application** built on the LangChain framework. It goes beyond standard LLM wrappers by implementing a smart **reasoning engine (Agent)** that can dynamically utilize external tools and APIs to answer complex, multi-step queries accurately.

A primary focus was creating a seamless and transparent user experience, achieved through real-time streaming of both the final answer and the agent's internal thought process. This demonstrates mastery of modern, extensible AI engineering patterns.

## ✨ Key Features

| Feature | Description | Technical Implementation |
| :--- | :--- | :--- |
| **Intelligent Multi-Tool Agent** | The core of the application is a powerful agent capable of analyzing user intent and autonomously deciding which tools to use, preventing hallucinations and enhancing answer accuracy. | LangChain Agent Executor and ReAct prompting mechanism. |
| **Dynamic Tool Set** | Integrated a diverse set of tools to handle different query types reliably. | **External API Tool:** Configured for real-time web search (e.g., using Serper API) to access up-to-date information. **Internal Utility Tools:** Custom functions (`add`, `multiply`, etc.) integrated for deterministic arithmetic, ensuring calculation accuracy. |
| **Real-Time Streaming UX** | Provides an immediate and engaging user interface by streaming output as it's generated, significantly improving perceived performance. | LangChain Expression Language (LCEL) with custom callback handlers to stream both token generation and intermediate agent steps. |
| **Transparent Reasoning** | Users receive real-time updates on the agent's thought process (tool selection, input parameters) before the final answer appears. | Intermediate steps of the Agent execution are streamed, offering crucial insight and building user trust. |
| **Structured & Verifiable Output** | Responses are highly reliable and traceable, moving beyond a simple block of text. | Final output is structured to include **Citations** from web sources (when used) and a clear list of the **Tools Used** for verification. |
| **Complex Chain-of-Thought** | The agent successfully handles queries that require chaining multiple tools in sequence (e.g., *Find the current temperature in NYC, then multiply it by 5, and report in Celsius*). | Demonstrated advanced prompt engineering and function calling capabilities within the agent setup. |

## 🛠️ Technology Stack

  * **Primary Framework:** LangChain (using the latest stable version, v0.3+)
  * **Language:** Python
  * **LLM Provider:** \[**Customize:** e.g., OpenAI API, Anthropic Claude, or a self-hosted model]
  * **Web Search:** Serper API
  * **Web Framework/Interface:** \[**Customize:** e.g., Streamlit, Flask, or Gradio for the chatbot interface]
  * **Dependencies:** `langchain`, `uvicorn`, `serper-client`, `pydantic` (for structured output), etc.

## 🚀 Getting Started

## Setup Environment Variables

1. Copy the `.env` file and add your API keys:
   ```
   OPENAI_API_KEY=your-actual-openai-api-key
   SERPAPI_API_KEY=your-actual-serpapi-key
   ```

## Run the API

* Install dependencies: `pip install -r requirements.txt`
* `cd` into the `/api` directory
* execute `uvicorn main:app --reload` to start the API
* you can find the API docs at `http://localhost:8000/docs`
* you can test the streaming by running the `streaming-test.ipynb` notebook

## Run the App

* `cd` into the `/app` directory
* execute `npm install` to install the dependencies
* execute `npm run dev` to start the app
* you can find the app at `http://localhost:3000`


## 📈 Future Enhancements

  * **Memory Integration:** Add conversational memory to allow the agent to recall previous interactions within a session.
  * **Asynchronous Operations:** Refactor tool execution to use `async/await` for better concurrent handling and reduced latency.
  * **Persistence Layer:** Integrate a vector database (e.g., Chroma, Pinecone) for Retrieval-Augmented Generation (RAG) capabilities, allowing the agent to query a private document base.

-----

