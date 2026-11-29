---
name: gradio-streamlit-ai-apps
description: >-
  use this when building or architecting AI demo or internal apps with Gradio or
  Streamlit: chat and agent demos, RAG with sources, scaling, auth, and when to
  move a demo onto Next.js plus a Python API.
---
<!-- Source: reconstructed on 2026-11-28 from the skill-creation conversation and the shared-library catalog description. The shared-library SKILL.md was listed in the catalog but the file was missing on the box, so this is not a byte-for-byte copy of the library file. Replace with the verbatim body if the library file is recovered. -->

# Gradio and Streamlit AI apps

Goal: ship a useful AI demo or internal app quickly in Python, with enough structure that it can be thrown away or promoted to a real API and web UI without a rewrite of the business logic.

## 1. When to use these tools
- Good for pilots, internal tools, and research demos: chat, file upload, quiz review, RAG with visible sources.
- Prefer Streamlit or Gradio when the whole team is in Python and the UI is simple. Do not spend a launch window on frontend polish.
- Move to Next.js (or another product UI) plus a FastAPI API when you need accounts, a design system, accessibility at scale, PWA/offline, or a public marketing site. Keep the agent and domain logic in the API so the UI can change.

## 2. Chat, agents, and RAG
- Streaming chat when the host supports it. Show tool or retrieval sources next to the answer.
- Keep prompts, tools, and session state out of the widget callbacks as much as possible; call a service layer the FastAPI app can reuse.
- Session memory should be explicit. Do not treat reruns or refreshes as durable storage.

## 3. Auth, scaling, and deploy
- Put a real auth gate in front of any app that sees learner data or API keys. The default public share link is not an access-control plan.
- One user in a demo is not a load test. For production traffic, put the model and plan work behind an API and a queue; do not run long jobs inside a request-tied script process if you can avoid it.
- Containerize, honor `PORT`, keep secrets in the environment, and disable public debug modes.

## 4. Quality bar
- Works without a key in demo or fixture mode.
- Errors are visible and recoverable. Sources are cited when retrieval is used.
- If the app is a stepping stone, document the API shape the next UI should call.

## Output
A running demo, the service functions the API will reuse, auth and secret notes, and a clear recommendation: stay on Gradio/Streamlit or graduate to Next.js plus FastAPI.
