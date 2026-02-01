# Tempo Interview Assignment - Website Project Plan

## Project Overview
Create a clean, professional website to showcase a take-home assignment for a Tempo job interview. The site should mirror Tempo's design aesthetic and branding while providing a password-protected space to present interview assignment answers.

## Design Requirements

### Visual Theme & Branding
- **Inspiration Sites:**
  - Main site: https://tempo.xyz/
  - Docs site: https://docs.tempo.xyz/
  
- **Design Aesthetic:**
  - Clean, modern, professional blockchain/fintech design
  - Dark mode support (Tempo uses both light and dark themes)
  - Minimalist layout with emphasis on readability
  - Professional typography (similar to Tempo's clean sans-serif fonts)
  - Subtle animations and smooth transitions
  - Spacious layouts with good use of whitespace

- **Color Palette (extract from Tempo sites):**
  - Use Tempo's color scheme including their brand colors
  - Dark theme with light text for code/technical sections
  - Light theme option with dark text
  - Accent colors for CTAs and highlights
  - Professional gradient backgrounds where appropriate

- **Typography:**
  - Clean, modern sans-serif fonts similar to Tempo
  - Clear hierarchy (headings, subheadings, body text)
  - Code blocks with monospace fonts
  - Readable font sizes (16px+ for body text)

## Site Structure

### Pages Required
1. **Home Page (index.html)**
   - Brief introduction/welcome message
   - Overview of the assignment
   - Navigation to the three question pages
   - Professional hero section
   - Clean, scannable layout

2. **Question 1 Page**
   - Placeholder content area (blank for now)
   - Will be filled with answer content later
   - Should support markdown/formatted content
   - Code syntax highlighting if needed

3. **Question 2 Page**
   - Placeholder content area (blank for now)
   - Same formatting capabilities as Question 1

4. **Question 3 Page**
   - Placeholder content area (blank for now)
   - Same formatting capabilities as Question 1

### Navigation
- Clean header with site navigation
- Active page indicator
- Mobile-responsive hamburger menu
- Link to home from all pages
- Smooth page transitions

## Authentication Requirements

### Password Protection
- **Simple, configurable password system**
- Password gate BEFORE accessing any content
- Password should be:
  - Set via environment variable or config file
  - Easy to change without code modification
  - Stored securely (hashed, not plain text)
  
- **User Experience:**
  - Clean password entry form on initial visit
  - Remember authentication in session/localStorage
  - Optional "logout" functionality
  - Friendly error message for incorrect password
  - No username required (password only)

- **Implementation Notes:**
  - Client-side authentication is acceptable for this use case
  - Keep it simple - this is a demo/assignment site, not production security
  - Clear instructions for setting the password

## Technical Requirements

### Technology Stack
- **Frontend Framework:** Modern React (Vite or Next.js recommended)
- **Styling:** Tailwind CSS (for rapid, professional styling)
- **Routing:** React Router or Next.js routing
- **Password Hashing:** bcryptjs or similar for client-side hashing
- **Deployment Ready:** Should be easy to deploy to Vercel, Netlify, or similar

### Code Quality
- Clean, well-organized component structure
- Responsive design (mobile, tablet, desktop)
- Fast loading times
- Semantic HTML
- Accessibility considerations (ARIA labels, keyboard navigation)
- No console errors or warnings

### File Structure (Suggested)
```
/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   ├── PasswordGate.jsx
│   │   └── Layout.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Question1.jsx
│   │   ├── Question2.jsx
│   │   └── Question3.jsx
│   ├── styles/
│   │   └── globals.css
│   ├── config/
│   │   └── auth.js
│   └── App.jsx
├── public/
│   └── (assets)
├── .env.example
├── package.json
└── README.md
```

## Features Checklist

### Must-Have Features
- [ ] Password protection on site entry
- [ ] Home page with clean introduction
- [ ] Three separate pages for questions (blank/placeholder content)
- [ ] Responsive navigation
- [ ] Mobile-responsive design
- [ ] Tempo-inspired visual design
- [ ] Easy password configuration
- [ ] Dark/light mode toggle (optional but nice to have)

### Nice-to-Have Features
- [ ] Smooth page transitions
- [ ] Code syntax highlighting support (for future content)
- [ ] Markdown rendering support (for future content)
- [ ] Print-friendly styling
- [ ] Copy-to-clipboard for code blocks
- [ ] Loading states and smooth animations

## Configuration & Deployment Notes

### Environment Variables
Create a `.env` file with:
```
VITE_SITE_PASSWORD=your-password-here
```

### Password Setup Instructions
Include clear instructions in README.md for:
1. How to set the password
2. How to change the password
3. How to build and deploy

### Deployment Preparation
- Include build scripts in package.json
- Ensure all dependencies are listed
- Create clear README with deployment steps
- **Primary deployment target: Vercel** (recommended for React/Next.js)
- Alternative: Netlify or GitHub Pages
- Include example .env file
- Ensure build output is optimized
- Add vercel.json or netlify.toml if needed for routing

### Git Repository Setup
- Initialize git repository from the start
- Create comprehensive .gitignore (node_modules, .env, build folders)
- Make initial commit after project scaffold
- Prepare for GitHub remote (will be added later)
- Include clear commit messages

## Content Placeholders

### Home Page Content (Initial)
```
# Welcome to My Tempo Interview Assignment

This site contains my responses to the Tempo take-home assignment.

## Questions
- Question 1: [Title TBD]
- Question 2: [Title TBD]  
- Question 3: [Title TBD]

Please navigate using the menu above to view my answers.
```

### Question Pages (Initial)
```
# Question [N]

Content will be added here.
```

## Success Criteria
The project is complete when:
1. ✅ Site loads quickly and looks professional
2. ✅ Password protection works correctly
3. ✅ All four pages are accessible and navigable
4. ✅ Design clearly echoes Tempo's aesthetic
5. ✅ Site is mobile responsive
6. ✅ Code is clean and well-organized
7. ✅ README includes clear setup/deployment instructions
8. ✅ Easy to add content to question pages later
9. ✅ Password is configurable via environment variable
10. ✅ Site is ready to deploy

## Timeline
This should be achievable in a single Claude Code session (1-2 hours of AI-assisted development).

## Notes for Claude Code
- Prioritize clean, professional code
- Use modern React best practices
- Make it easy to add content later
- Focus on simplicity and maintainability
- Include helpful comments for future modifications
- Generate a comprehensive README

## First Run Instructions for Claude Code

When starting this project:
1. **Use Vite + React + Tailwind CSS** for the tech stack
2. **Create all necessary config files** (package.json, vite.config.js, tailwind.config.js, etc.)
3. **Set up the complete folder structure** as outlined above
4. **Implement the password gate first** - it's critical for the assignment
5. **Create a detailed README.md** with:
   - Setup instructions
   - How to set the password
   - How to run locally
   - How to build for production
   - Deployment instructions (prepared for Vercel)
6. **Create .env.example** showing the password variable format
7. **Make the site immediately runnable** with `npm install && npm run dev`
8. **Test that hot-reload works** for easy content updates later

## Post-Build Checklist
After Claude Code completes the initial build:
- [ ] Run `npm install` and verify no errors
- [ ] Run `npm run dev` and visit localhost
- [ ] Test password protection works
- [ ] Test navigation between all pages
- [ ] Test on mobile viewport
- [ ] Make initial git commit
- [ ] Test build command (`npm run build`)
- [ ] Verify dark/light mode if implemented