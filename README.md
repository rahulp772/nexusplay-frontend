# NexusPlay Frontend

NexusPlay is a next-generation gaming marketplace and community platform designed to offer an immersive experience for gamers. This repository contains the frontend application, built with the latest web technologies to deliver a high-performance, visually stunning, and responsive user interface.

![NexusPlay](/reference/gaming_platform_landing_page/screen.png)

## 🚀 Technologies

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Core:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Linting:** [ESLint](https://eslint.org/)

## ✨ Key Features

NexusPlay includes a comprehensive suite of features for a modern gaming platform:

*   **🛒 Digital Storefront:**
    *   Dynamic game listing with filtering and sorting.
    *   Flash sales, featured bundles, and trending sections.
    *   Detailed game pages with media galleries, system requirements, and reviews.
    *   Shopping cart and checkout flows.

*   **👤 User Experience:**
    *   **User Profiles:** Activity feeds, career stats, trophy cabinets, and customization.
    *   **Wishlist:** Manage and track desired games.
    *   **Library:** Access purchasing history and downloads.

*   **🌐 Community & Social:**
    *   **Community Hub:** Discussion forums, trending topics, and user interactions.
    *   **News & Updates:** Latest gaming news, articles, and press releases.

*   **🎨 Modern UI/UX:**
    *   **Responsive Design:** Fully optimized for mobile, tablet, and desktop.
    *   **Theming:** Dark mode centric design with vibrant accents.
    *   **Interactive Elements:** Custom animations and transitions (Framer Motion integration in progress).

## 🛠️ Getting Started

### Prerequisites

Ensure you have the following installed:
*   Node.js (v20 or higher recommended)
*   npm, yarn, pnpm, or bun

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rahulp772/nexusplay-frontend.git
    cd nexusplay-frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── components/       # Reusable UI components (Hero, GameCard, Navbar, etc.)
│   ├── context/          # React Context providers (Auth, Theme, Cart, etc.)
│   ├── data/             # Mock data for rapid prototyping
│   ├── globals.css       # Global styles and Tailwind imports
│   └── page.tsx          # Landing page
├── public/               # Static assets (images, icons)
├── reference/            # Design references and screenshots
└── ...config files
```

## 🤝 Contributing

Contributions are welcome! Please feel free to verify functionality, submit a Pull Request, or open an issue for bugs and feature requests.

## 📄 License

This project is open-source.
