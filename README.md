# Chess.com Homepage Clone – Aadityaveer

A responsive, single-page homepage inspired by Chess.com, built with plain HTML, CSS, and JavaScript. It features a fixed sidebar navigation, a hero section with a chessboard image, a sign-up call to action, feature cards, an embedded chess video, popup modals for Log In / Sign Up, and a light/dark theme toggle.

## Project Structure

```
Chess_Homepage_Aadityaveer/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── chess-assets/
│   │   └── chessboard.png
│   └── screenshots/
│       └── (project screenshots used in this README)
└── README.md
```

| Path | Description |
|------|-------------|
| `index.html` | Page markup: sidebar, hero, sign-up CTA, features, video, footer, popup modal |
| `css/style.css` | Layout, colors (Chess.com green and dark palette), dark mode, responsive rules |
| `js/script.js` | Theme toggle, popup modal logic, button interactions |
| `images/chess-assets/` | Chessboard image used in the hero section |
| `images/screenshots/` | Screenshots of the finished project |

## Screenshots

### 1. Home Page (Dark Mode)

![Home page in dark mode](images/screenshots/01-home-dark-mode.png)

The landing view. A fixed sidebar on the left holds the logo, navigation links (Home, Sign Up, Features, Video, About), and the Light Mode / Log In / Sign Up buttons. The hero section shows the headline "Play Chess Online on the #1 Site!", **Play Now** and **Play Bots** buttons, and a chessboard image. Below it is the account sign-up banner with **Sign Up Free** and **Play as Guest** buttons.

### 2. Features Section (Dark Mode)

![Features section in dark mode](images/screenshots/02-features-dark-mode.png)

Four feature cards laid out in a 2×2 grid: **Play Online**, **Puzzles**, **Lessons**, and **Tournaments**. Each has a short description and a green action button (Start Playing, Solve Puzzles, View Lessons, Join Arena).

### 3. Video Section and Footer (Dark Mode)

![Video section and footer](images/screenshots/03-video-footer-dark-mode.png)

The "Watch & Learn Chess" section embeds a YouTube video in a responsive 16:9 frame. At the bottom, the footer lists help links (Help, Chess Terms, Fair Play, Privacy Policy, User Agreement), social links (YouTube, Twitter, Instagram, Discord), and the copyright line.

### 4. Navigating to Features

![Clicking Features in the sidebar scrolls to the features section](images/screenshots/04-features-navigation.png)

Clicking **Features** in the sidebar jumps straight to the features section. The URL changes to `index.html#features`, the **Features** link is highlighted in green on hover, and the page scrolls to the "Explore Chess.com Features" heading. This works through simple anchor links (`href="#features"`) that point to the section's `id`. The other sidebar and footer links work the same way.

### 5. Light Mode

![Home page in light mode](images/screenshots/05-light-mode.png)

Clicking the theme button switches the page to light mode: a light gray background, white cards, and dark text, while the sidebar stays dark. The button label changes from **Light Mode** to **Dark Mode** so the user can switch back.

### 6. Log In Popup

![Log In popup](images/screenshots/06-login-popup.png)

Clicking **Log In** opens a modal over a dimmed background titled "Log In to Chess.com". The username field is focused automatically. **Continue** submits (an empty username shows a warning), and **Close**, clicking the dark overlay, or pressing **Esc** dismisses it.

### 7. Sign Up Popup

![Sign Up popup](images/screenshots/07-signup-popup.png)

The **Sign Up** buttons (sidebar and the banner's **Sign Up Free**) open the same modal with a different title, "Create Free Account", and the prompt "Choose a username to sign up:". The modal text changes depending on which button was clicked, using one reusable popup.

## Features

- **Fixed sidebar navbar** with an inline SVG logo, anchor links, and theme/login/sign-up buttons
- **Hero section** with headline, Play Now / Play Bots buttons, and a chessboard image
- **Sign-up call to action** with "Sign Up Free" and "Play as Guest"
- **Feature cards** (CSS grid, 2 columns on desktop, 1 on mobile)
- **Embedded YouTube video** in a responsive 16:9 frame
- **Reusable popup modal** with username validation
- **Dark / light mode toggle** that updates the whole page and the button label
- **Smooth in-page navigation** using anchor links
- **Accessibility touches**: ARIA labels, `role="dialog"`, `aria-modal`, `aria-hidden` updates
- **Responsive design** with breakpoints at 800px and 600px (the sidebar becomes a top bar on small screens)

## How It Works

- **Log In, Sign Up, Play Now, Play Bots** open the popup with a title and prompt specific to that action.
- After entering a username and clicking **Continue**, an alert welcomes the user and confirms the selected action.
- **Feature card buttons** and **Play as Guest** show placeholder alerts.
- **Theme button** toggles the `dark-mode` class on `<body>`; all colors switch through CSS.

## Technologies Used

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (Flexbox, Grid, `aspect-ratio`, media queries)
- JavaScript (ES6, DOM manipulation, event listeners)

## Getting Started

1. Download or clone the project folder.
2. Make sure the file paths in `index.html` match the folder structure above:
   ```html
   <link rel="stylesheet" href="css/style.css">
   <img src="images/chess-assets/chessboard.png" alt="...">
   <script src="js/script.js" defer></script>
   ```
3. Open `index.html` in any modern browser, or run it with the VS Code Live Server extension. No build tools or dependencies are needed.

> **Note:** The video section loads from YouTube, so an internet connection is required for it to play.

## Customization

- Change the theme colors (`#769656`, `#262421`) in `css/style.css`.
- Replace the hero image in `images/chess-assets/`.
- Swap the YouTube link in the `<iframe>` inside `index.html`.
- Connect the popup and card buttons to real pages or a backend.

## Possible Improvements

- Add real authentication and a playable chessboard
- Save the dark-mode preference with `localStorage`
- Replace `alert()` calls with inline messages
- Add a mobile hamburger menu

## Author

**Aadityaveer**

## Disclaimer

This is an educational project and is not affiliated with Chess.com.
