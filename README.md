# FM Scout Analytics

<p align="center">
  <img src="https://raw.githubusercontent.com/gabrielss2406/FM-Moneyball-Scout/refs/heads/main/src/assets/logo.png?token=GHSAT0AAAAAAC57S5ARPWPFUU6RGQ6CRCGU2JHQ6NQ" alt="FM Moneyball Scout Logo" width="200"/>
</p>

## 💡 Concept and Inspiration

### The Moneyball Philosophy

This project is inspired by the "Moneyball" philosophy, famously adopted by Billy Beane and the Oakland Athletics baseball team. The core idea is to leverage statistical analysis to identify and acquire undervalued players. Instead of relying on traditional scouting and paying high prices for popular stars, Moneyball focuses on data-driven metrics to find players who are statistically effective but overlooked by the market, allowing a team to build a competitive squad on a limited budget.

In the context of Football Manager, this means moving beyond star ratings and media hype. **FM Scout Analytics** is a tool designed to apply this philosophy to your own FM24 save. It helps you analyze in-game data, identify key performance indicators, and ultimately discover hidden gems who can deliver high value for a low cost.

As Billy Beane's character puts it in the movie *Moneyball*, the goal is to solve the problem of rich teams having an unfair advantage.

[Inspiration of Moneyball in FM24](https://www.youtube.com/watch?v=LHY0KNdjbSo&t=564s)

## ✨ Features

-   **📊 Detailed Player Analysis**: Upload your Football Manager player lists (in `.html` format) and view their attributes in a rich, interactive table.
-   **🤖 AI-Powered Analysis**: Harness the power of AI to get an in-depth analysis of a player's profile, strengths, weaknesses, and potential.
-   **💾 Saved Views**: Create and save different column and filter configurations for quick access to your custom analyses.
-   **🌐 Multi-Language Support**: Available in Portuguese, English, and Spanish.
-   **🔒 User Authentication**: Create your account to save your views and maintain your analysis history.

## 🚀 Tech Stack

This project was built using a set of modern and robust technologies, focusing on performance and developer experience.

-   **Framework**: [React](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
-   **Routing**: [React Router](https://reactrouter.com/)
-   **Global State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
-   **Server State Management**: [TanStack Query](https://tanstack.com/query/latest)
-   **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
-   **Authentication**: [Firebase](https://firebase.google.com/)
-   **Feature Flags**: [Unleash](https://www.getunleash.io/)
-   **Internationalization**: [Tolgee](https://tolgee.io/)

## ⚙️ How to Run the Project Locally

To run the project on your local machine, follow the steps below.

### Prerequisites

-   [Node.js](https://nodejs.org/en) (version 20 or higher)

### Installation and Execution

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/fm-scout-analytics.git
    cd fm-scout-analytics
    ```

2.  **Install the dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    -   Fill in the required environment variables, such as the Firebase keys.

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

5.  **Open your browser:**
    Access `http://localhost:3000` to see the application running.