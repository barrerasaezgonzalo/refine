

# Refine AI

**Turn rough ideas into better prompts.**

Refine AI is a prompt refinement tool designed to help users transform incomplete ideas into clear, structured, and actionable prompts.

Instead of struggling to write the perfect prompt from scratch, users can describe what they want to achieve, provide additional context, and let Refine guide them through the process.

The result is a more precise prompt, ready to copy or use with an AI assistant.

[**Live Demo**](https://refine-steel.vercel.app/)
---

## Features

- **Prompt Templates** — Start with predefined templates for different use cases.
- **Two Working Modes** — Choose the workflow that best fits your prompt creation process.
- **Structured Input** — Organize your ideas through specific fields:
  - Idea 
  - Role
  - Context
  - Objective
  - Format and Tone
  - Restrictions
- **Guided Questions** — Answer optional AI-generated questions to provide more context and improve the final result.
- **Prompt Refinement** — Generate an improved version of your original prompt.
- **Prompt Preview** — Review the refined prompt before using it.
- **Improvement Feedback** — Understand what changed and why the prompt was improved.
- **Copy Prompt** — Copy the final result to your clipboard.
- **Download Prompt** — Save the generated prompt.
- **Send to ChatGPT** — Continue working with the refined prompt in ChatGPT.
- **Regenerate** — Generate another version while preserving your current configuration.
- **Reset** — Start a new refinement process.

## How It Works

```text
Choose a template or start from scratch
              ↓
Describe your idea
              ↓
Complete the prompt fields
              ↓
Answer optional guided questions
              ↓
Refine your prompt
              ↓
Review the improved version
              ↓
Copy, download or send to ChatGPT
```

## Prompt Structure

Refine organizes the information into structured sections to help produce more complete instructions.

| Field | Purpose |
|---|---|
| Idea | Describe what you want to accomplish. |
| Role | Define the role the AI should assume. |
| Context | Provide relevant background information. |
| Objective | Specify the expected outcome. |
| Format & Tone | Define how the response should be presented. |
| Restrictions | Specify limitations and requirements. |

## Architecture

The application separates the user interface, prompt refinement logic, and API communication.

### Main Components

- `PromptRefiner.tsx` — Main prompt refinement interface.
- `PromptPreview` — Displays the generated prompt.
- `PromptForm` — Handles structured prompt input.
- `PromptProgress` — Provides feedback during the refinement process.

### Main Hook

- `usePromptRefiner.ts` — Manages the prompt refinement workflow and state.

### API

```text
/api/ai/refine
```

The refinement endpoint provides a dedicated layer for AI processing, keeping the interface independent from the underlying AI implementation.

## Tech Stack

The project uses a modern React-based architecture with a dedicated API layer for prompt refinement.

<!-- Add the confirmed project technologies here. -->

## Quality Checks

The project passes the following checks:

```bash
npm run build
npm run lint
npx knip
```

## Project Status

**Functional application**

<img width="1123" height="825" alt="refine (6)" src="https://github.com/user-attachments/assets/c26bc16e-425b-47ec-9514-664867423995" />
<img width="1888" height="895" alt="refine (5)" src="https://github.com/user-attachments/assets/f53e2e86-8f7d-41df-992f-723560e964f6" />
<img width="1890" height="896" alt="refine (4)" src="https://github.com/user-attachments/assets/30c94846-c509-4258-9f29-312f91b4be76" />
<img width="1895" height="901" alt="refine (3)" src="https://github.com/user-attachments/assets/2e10d84a-90b0-4f5c-bf88-7edc9ad1e5f5" />
<img width="1852" height="888" alt="refine (2)" src="https://github.com/user-attachments/assets/8b9b5e1b-c3e5-4bbc-92d2-ad198d7f5b75" />
<img width="1869" height="909" alt="refine (1)" src="https://github.com/user-attachments/assets/1809fe85-019c-41b1-97c8-4be9d777a5a9" />
<img width="1142" height="838" alt="refine (7)" src="https://github.com/user-attachments/assets/d8ee99c6-ea9b-48f9-bbe2-6b508e286a6a" />


The current implementation includes the complete prompt refinement workflow, from initial idea and structured input to the final improved prompt.

---

*Better prompts start with better questions.*

