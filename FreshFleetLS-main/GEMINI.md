# FreshFleetLS - Gemini Integration

This document outlines the integration of FreshFleetLS with the Gemini API for enhanced functionalities.

## API Key Configuration

To use Gemini features, you need to configure your Gemini API key.

1.  **Obtain a Gemini API Key:** If you don't have one, you can generate a new API key from the [Google AI Studio](https://aistudio.google.com/app/apikey).

2.  **Store the API Key Securely:** It is highly recommended to store your API key as an environment variable rather than directly in your code.

    *   **Linux/macOS:**
        ```bash
        export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
        ```

    *   **Windows (Command Prompt):**
        ```cmd
        set GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
        ```

    *   **Windows (PowerShell):**
        ```powershell
        $env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
        ```

    Replace `"YOUR_GEMINI_API_KEY"` with your actual API key.

## Python Integration Example

Here's a basic Python example demonstrating how to interact with the Gemini API using the `google-generativeai` library.

### Installation

First, install the necessary library:

```bash
pip install google-generativeai
```

### Example Code
