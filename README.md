# AlgoVault 🚀

AlgoVault is a modern, premium web platform designed to be your personal Data Structures and Algorithms (DSA) workspace. It provides a distraction-free, LeetCode-inspired environment to organize your coding problems, write algorithmic strategies, and execute code directly in your browser.

## Features ✨

* **Full-Featured Code Workspace:** Professional IDE layout powered by Monaco Editor with syntax highlighting and auto-completion.
* **Live Code Execution:** Securely run **Python**, **Java**, and **C++** code directly in the browser via the Judge0 execution engine.
* **Dual Output Terminal:** View live compiler results (memory, execution time, and errors) and optionally copy/save manual outputs to your database.
* **Smart Organization:** Group your questions into custom folders and tag them by difficulty (Easy, Medium, Hard).
* **Rich Note-taking:** Document problem statements and write down your personal solving approaches/time complexities.
* **Modern UI:** Built with a stunning dark theme, glassmorphic effects, and highly responsive design.

## Tech Stack 🛠

* **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
* **Styling:** Tailwind CSS + Custom CSS (Glassmorphism & Gradients)
* **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL & OTP Authentication)
* **Code Editor:** Monaco Editor (`@monaco-editor/react`)
* **Code Execution API:** Judge0 Community Edition

## Getting Started 💻

### Prerequisites
Make sure you have Node.js installed, as well as a Supabase project set up.

### Environment Variables
Create a `.env` file in the root directory and add the following keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Database Schema (Supabase)
Ensure your Supabase `questions` table has the following critical columns to support the coding workspace:
* `code_java` (text)
* `code_python` (text)
* `code_cpp` (text)
* `code_sql` (text)
* `question_link` (text)
* `terminal_output` (text)

---
*Built as a high-performance workspace to master Data Structures and Algorithms.*