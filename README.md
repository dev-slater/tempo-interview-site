# Tempo Interview Assignment Site

A clean, professional website to showcase take-home assignment responses for a Tempo job interview. Built with Vite, React, and Tailwind CSS.

## Features

- Password-protected access
- Dark/light mode toggle
- Mobile-responsive design
- Tempo-inspired aesthetic
- Markdown support with syntax highlighting
- Ready for Vercel deployment

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd tempo-interview-site

# Install dependencies
npm install

# Create your environment file
cp .env.example .env

# Edit .env and set your password
# VITE_SITE_PASSWORD=your-secure-password

# Start the development server
npm run dev
```

The site will be available at `http://localhost:5173`

## Setting the Password

### Option 1: Environment Variable (Recommended for Production)

1. Create a `.env` file in the project root (copy from `.env.example`)
2. Set your password:
   ```
   VITE_SITE_PASSWORD=your-secure-password
   ```

### Option 2: Default Password (Development Only)

If no environment variable is set, a default password is configured in `src/config/auth.js`.

**Important:** Always use an environment variable for production deployments!

## Adding Content to Question Pages

Each question page is located in `src/pages/`:

- `Question1.jsx` - First question response
- `Question2.jsx` - Second question response
- `Question3.jsx` - Third question response

To add content, edit the `questionContent` variable in each file. The content supports full Markdown syntax:

```jsx
const questionContent = `
## My Answer

Here's my response to the question...

### Code Example

\`\`\`javascript
function example() {
  return "Hello, Tempo!";
}
\`\`\`

### Key Points

- Point one
- Point two
- Point three
`
```

## Development

```bash
# Start development server with hot-reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint the code
npm run lint
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add the environment variable:
   - Name: `VITE_SITE_PASSWORD`
   - Value: Your secure password
4. Deploy!

Or use the Vercel CLI:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable
vercel env add VITE_SITE_PASSWORD
```

### Other Platforms

The site can also be deployed to:

- **Netlify**: Drag and drop the `dist` folder after running `npm run build`
- **GitHub Pages**: Use a GitHub Action to build and deploy
- **Any static hosting**: Upload the contents of `dist` after building

## Project Structure

```
tempo-interview-site/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Navigation header
│   │   ├── Footer.jsx        # Page footer
│   │   ├── Layout.jsx        # Main layout wrapper
│   │   ├── PasswordGate.jsx  # Password protection
│   │   ├── QuestionLayout.jsx # Question page template
│   │   └── ThemeToggle.jsx   # Dark/light mode toggle
│   ├── pages/
│   │   ├── Home.jsx          # Home page
│   │   ├── Question1.jsx     # Question 1 response
│   │   ├── Question2.jsx     # Question 2 response
│   │   └── Question3.jsx     # Question 3 response
│   ├── config/
│   │   └── auth.js           # Authentication utilities
│   ├── styles/
│   │   └── globals.css       # Global styles & Tailwind
│   ├── App.jsx               # Main app component
│   └── main.jsx              # Entry point
├── public/                   # Static assets
├── .env.example              # Environment template
├── vercel.json               # Vercel configuration
├── tailwind.config.js        # Tailwind configuration
├── vite.config.js            # Vite configuration
└── package.json
```

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Markdown**: react-markdown
- **Syntax Highlighting**: react-syntax-highlighter
- **Password Hashing**: bcryptjs

## License

Private - For Tempo interview purposes only.
