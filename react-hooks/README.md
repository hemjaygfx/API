# 🎬 Movie App

A modern, interactive React application for managing a movie collection with real-time filtering and dynamic form submission capabilities.

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Components](#components)
- [Features in Detail](#features-in-detail)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Movie Management**: View, add, and delete movies from your collection
- **Real-time Filtering**: Filter movies by title and minimum rating instantly
- **Responsive UI**: Beautiful card-based layout with responsive grid
- **Interactive Buttons**: Smooth hover effects with scale and shadow animations
- **Form Submission**: Add new movies with validation
- **Dynamic State Management**: Using React Hooks for state management
- **Professional Styling**: Inline CSS with modern design patterns

## 🎥 Demo

After installation, run the development server and the application will display:
- A movie gallery with poster images
- Filter controls for searching by title and rating
- A form to add new movies to the collection
- Delete buttons with hover effects on each movie card

## 🛠️ Tech Stack

- **React 18+** - UI library with functional components
- **React Hooks** - useState for state management
- **Vite** - Fast build tool and development server
- **JavaScript (ES6+)** - Modern JavaScript syntax
- **CSS3** - Inline styling with modern CSS features

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/hemjaygfx/react-hooks.git
   cd react-hooks
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🚀 Usage

### Adding a Movie
1. Fill in the movie details in the form:
   - Movie title
   - Description
   - Poster URL
   - Rating (1-5)
2. Click "Add Movie" button to submit
3. The new movie will appear in the gallery

### Filtering Movies
1. Use the **Search by title** input to filter by movie name
2. Use the **Minimum rating** input to show only movies with that rating or higher
3. Filters work in real-time as you type

### Deleting a Movie
1. Click the red "Delete Movie" button on any movie card
2. The movie will be immediately removed from the collection

## 📁 Project Structure

```
react-hooks/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx       # Individual movie card component
│   │   ├── MovieList.jsx       # Movie gallery grid component
│   │   ├── MovieForm.jsx       # Form for adding new movies
│   │   └── Filter.jsx          # Filter controls component
│   ├── data/
│   │   └── movies.jsx          # Initial movie data
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # Entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🧩 Components

### App.jsx
Main component that manages global state for:
- Movie list
- Title filter
- Rating filter
Handles movie addition and deletion logic.

### MovieList.jsx
Displays movies in a responsive grid layout and passes data to MovieCard components.

### MovieCard.jsx
Individual movie card displaying:
- Movie poster image
- Title and description with proper text overflow handling
- Rating display
- Delete button with hover effects

### Filter.jsx
Two input fields for:
- Title-based search
- Minimum rating filter

### MovieForm.jsx
Form component for adding new movies with:
- Input validation
- Form reset after submission
- Submit button with hover effects

## 🎨 Features in Detail

### Responsive Layout
- MovieCard uses flexbox to prevent text overflow
- Long descriptions are contained within the card with proper spacing
- Rating and delete button remain aligned at the bottom

### Button Effects
- **Hover state**: Buttons scale up 5% and display shadow effect
- **Smooth transitions**: 0.3s animation for professional feel
- Applied to both "Add Movie" and "Delete Movie" buttons

### State Management
The app uses React's `useState` hook to manage:
```javascript
const [movies, setMovies] = useState(moviesData);
const [titleFilter, setTitleFilter] = useState("");
const [ratingFilter, setRatingFilter] = useState(0);
```

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use functional components with hooks
- Keep components modular and reusable
- Maintain consistent code style
- Test features before submitting PR

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Hemjay**
- GitHub: [@hemjaygfx](https://github.com/hemjaygfx)

## 🙏 Acknowledgments

- Built with React and Vite
- Movie data sourced from IMDb
- Inspired by modern web development practices

---

**Happy coding! 🚀**
