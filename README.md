# **README.md**

```markdown

# 📊 Results Summary Component


This is a solution to Frontend Mentor's **Results Summary Component** challenge - a responsive web application that displays test results with a clean, modern UI. The project fetches data from a JSON file and dynamically renders score cards for different categories.

![Project Preview](/preview.png)

## 🌟 Features

- **Responsive Design**: Fully responsive across mobile, tablet, and desktop

- **Dynamic Content**: Data loaded asynchronously from JSON file

- **Modern UI**: Gradient backgrounds, smooth hover effects, card shadows

- **Performance Optimized**: Uses Tailwind CSS via CDN, font swapping

- **Accessible**: Semantic HTML structure and proper alt text

- **Interactive Elements**: Hover states on buttons and cards

## 📁 Project Structure

```txt

results-summary-component/

├── index.html          # Main HTML structure

├── style.css           # Custom styles and font definitions

├── script.js           # JavaScript for dynamic content

├── data.json           # Test data in JSON format

└── assets/

    ├── images/         # Icons and favicon

    │   ├── icon-reaction.svg

    │   ├── icon-memory.svg

    │   ├── icon-verbal.svg

    │   ├── icon-visual.svg

    │   └── favicon-32x32.png

    └── fonts/          # Custom font files

        └── static/

            ├── HankenGrotesk-Bold.ttf

            ├── HankenGrotesk-ExtraBold.ttf

            └── HankenGrotesk-Medium.ttf

```

## 🚀 Quick Start

### Prerequisites

- A modern web browser
- Local server (for JSON fetching) or live server extension

### Installation

1\. **Clone or download the project**

```bash

git clone [repository-url]

cd results-summary-component

```

2\. **Open with Live Server**

- Install VS Code Live Server extension

- Right-click `index.html` → "Open with Live Server"

Then visit `http://localhost:8000`

## 🛠️ Technologies Used

- **HTML5**: Semantic markup

- **Tailwind CSS v4**: Utility-first styling via CDN

- **Vanilla JavaScript (ES6+)**: Dynamic content loading

- **Custom Fonts**: Hanken Grotesk (Medium, Bold, ExtraBold)

- **JSON**: Data storage and retrieval

## 📱 Responsive Breakpoints

| Device | Breakpoint | Layout |

|--------|------------|---------|

| Mobile | < 768px | Single column |

| Tablet | 768px+ | Two column side-by-side |

| Desktop | 1024px+ | Optimized two column |

## 🎨 Design Details

### Color Palette

| Purpose | Color | Hex |

|---------|-------|-----|

| Background | Pale Blue | `#ecf2ff` |

| Result Card Gradient | From | `#7857ff` to `#2e2be9` |

| Circle Gradient | From | `#4e21ca` to `#2421ca00` |

| Button | Dark Navy | `#303b5a` |

| Text Light | Light Lavender | `#c8c7ff` |

| Reaction | Light Red | `#ff5757` |

| Memory | Orange Yellow | `#ffb01f` |

| Verbal | Green Teal | `#00bd91` |

| Visual | Cobalt Blue | `#1125d4` |

### Typography

- **Font Family**: Hanken Grotesk

- **Weights**: Medium (500), Bold (700), ExtraBold (800)

- **Font Sizes**: Responsive scaling from 0.875rem to 3rem

## 🔧 Code Explanation

### HTML Structure (`index.html`)

- Semantic `<section>` elements for content separation

- Mobile-first responsive classes with Tailwind

- External resources loaded via CDN

- Clear separation of presentation and data layers

### JavaScript (`script.js`)

```bash

1\. loadData(): Fetches JSON data asynchronously

2\. displayData(): Dynamically creates DOM elements

3\. Error handling with try-catch blocks

// Data Flow:

JSON → fetch() → process → createElement() → append to DOM

```

### CSS (`style.css`)

- Custom `@font-face` declarations with `font-display: swap`

- Font loading optimization

- Global font application via utility class

### Data Structure (`data.json`)

```json

{

  "bgcolor": "Tailwind background color class",

  "color": "Tailwind text color class",

  "category": "Score category name",

  "score": "Numerical score (0-100)",

  "icon": "Path to SVG icon"

}

```

## 📊 Data Modification

To update scores or add new categories:

1\. Edit `data.json`:

```json

{

  "bgcolor": "bg-[#your-color]/10",

  "color": "text-[#your-color]",

  "category": "New Category",

  "score": 85,

  "icon": "./assets/images/icon-new.svg"

}

```

2\. Add corresponding SVG icon to `assets/images/`

## 🙏 Credits

- **Developer**: [Ifechi Glory]

- **Challenge Provider**: Frontend Mentor
