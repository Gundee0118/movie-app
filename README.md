# 🎬 Movie Z - Discover Movies

A modern movie browsing application built with Next.js 15, featuring a responsive design, dark/light theme, and comprehensive movie information from TMDB API.

## ✨ Features

- 🎞️ **Movie Carousel** - Autoplay carousel with now playing movies
- 🔍 **Search** - Real-time movie search with debouncing
- 🎭 **Genre Filtering** - Browse movies by genre
- ⭐ **Movie Details** - Comprehensive movie information including cast, crew, and ratings
- 🎥 **Trailer Playback** - Watch movie trailers via YouTube integration
- 📱 **Responsive Design** - Optimized for mobile, tablet, and desktop
- 🌗 **Dark/Light Theme** - Toggle between themes with next-themes
- 📄 **Pagination** - Browse through movie lists with pagination

## 🛠️ Tech Stack

- **Framework:** Next.js 15.3.2
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4
- **API:** TMDB (The Movie Database)
- **Components:** Radix UI, Lucide Icons
- **Carousel:** Embla Carousel
- **Video:** React YouTube
- **HTTP Client:** Axios

## 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd real-movie
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` file:

```bash
NEXT_PUBLIC_TMDB_API_TOKEN=your_tmdb_api_token_here
```

4. Get your TMDB API token from [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Go to [https://vercel.com](https://vercel.com) and sign in

3. Click "New Project" and import your repository

4. Add environment variable:

   - Key: `NEXT_PUBLIC_TMDB_API_TOKEN`
   - Value: Your TMDB API token

5. Click "Deploy"

### Manual Build

```bash
# Build the project
npm run build

# Start production server
npm run start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── _components/      # React components
│   ├── details/[id]/     # Movie detail pages
│   ├── genres/[id]/      # Genre-filtered pages
│   ├── popular/          # Popular movies page
│   ├── top-rated/        # Top rated movies page
│   ├── upcoming/         # Upcoming movies page
│   ├── search/           # Search results page
│   └── similar/[id]/     # Similar movies page
├── hooks/                # Custom API hooks
├── components/ui/        # UI components (buttons, inputs, etc.)
└── lib/                  # Utility functions
```

## 🌐 API Endpoints Used

- `/movie/now_playing` - Carousel movies
- `/movie/popular` - Popular movies
- `/movie/top_rated` - Top rated movies
- `/movie/upcoming` - Upcoming movies
- `/search/movie` - Search movies
- `/genre/movie/list` - Get genres
- `/discover/movie` - Filter by genre
- `/movie/{id}` - Movie details
- `/movie/{id}/credits` - Cast & crew
- `/movie/{id}/similar` - Similar movies
- `/movie/{id}/videos` - Movie trailers

## 📝 Environment Variables

- `NEXT_PUBLIC_TMDB_API_TOKEN` - Your TMDB API Bearer token (required)

## 🎨 Features in Detail

### Home Page

- Auto-playing carousel with top movies
- Popular, Top Rated, and Upcoming movie sections
- Genre navigation

### Search

- Real-time search with debouncing
- Full-screen search results page
- Pagination support

### Movie Details

- Movie poster and backdrop
- Title, rating, runtime, release date
- Overview and genres
- Director, writers, and cast
- Watch trailer button
- Similar movies section

### Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface

## 📄 License

MIT License - feel free to use this project for learning or production.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, contact: support@moviez.com

---

Made with ❤️ by Movie Z Team
