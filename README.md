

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

The current implementation includes the complete prompt refinement workflow, from initial idea and structured input to the final improved prompt.

---

*Better prompts start with better questions.*

