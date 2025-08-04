# 🌱 My Mood Garden

A beautiful, interactive self-care web application that tracks daily moods and activities, representing each entry as a plant in a virtual garden. Built with React, featuring smooth animations, responsive design, and a soothing user experience.

## ✨ Features

### 🏠 Home Page
- **Welcome Section**: Personalized greetings with motivational messages
- **Mood Logging**: Interactive mood selection with emoji buttons
- **Plant Preview**: See what plant will grow from your mood
- **Recent Plants**: Quick preview of latest mood entries
- **Success Animations**: Celebratory feedback when logging moods

### 🌿 Garden Page
- **Plant Collection**: Visual grid of all mood entries as plants
- **Advanced Filtering**: Filter by mood type with counts
- **Search Functionality**: Find plants by mood or notes
- **View Modes**: Switch between grid and list views
- **Sorting Options**: Sort by date, mood, or notes
- **Hover Animations**: Interactive plant cards with smooth effects

### 📊 Stats Page
- **Mood Analytics**: Beautiful charts using Recharts
- **Pie Chart**: Mood distribution breakdown
- **Bar Chart**: Mood frequency analysis
- **Line Chart**: Mood trends over the last 7 days
- **Overview Cards**: Key statistics and insights
- **Streak Tracking**: Current and longest mood logging streaks

### 📝 Journal Page
- **Reflection Entries**: Detailed journal entries with mood tracking
- **Expandable Notes**: Collapsible long entries for better readability
- **Mood Integration**: Each entry includes mood context
- **Rich Text**: Full-featured text input for detailed reflections
- **Entry Management**: Add, view, and delete journal entries

### ⚙️ Settings Page
- **Theme Toggle**: Switch between light and dark modes
- **Music Toggle**: Enable/disable background music
- **Data Export**: Download backup of all your data
- **Data Import**: Restore from backup files
- **Data Management**: Clear all data with confirmation
- **App Information**: Version and storage details

## 🎨 Design Features

### Color Palette
- **Soft Pastels**: Gentle, calming color scheme
- **Dark Mode Support**: Complete theme switching
- **Mood-Based Colors**: Each mood has its own plant color
- **Gradient Accents**: Beautiful gradient text and buttons

### Animations
- **Framer Motion**: Smooth page transitions and micro-interactions
- **Plant Growth**: Animated plant cards with hover effects
- **Loading States**: Elegant loading indicators
- **Success Feedback**: Celebration animations for user actions

### Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Large touch targets for mobile
- **Adaptive Layout**: Flexible grids and components
- **Progressive Enhancement**: Works on all devices

## 🛠️ Technical Stack

- **React 19**: Latest React with hooks and modern patterns
- **React Router**: Client-side routing with navigation
- **Framer Motion**: Advanced animations and transitions
- **Recharts**: Beautiful, responsive charts
- **Lucide React**: Modern icon library
- **CSS Variables**: Dynamic theming system
- **Local Storage**: Persistent data storage

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd plant-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Usage

### Logging Your Mood
1. Navigate to the Home page
2. Select your current mood from the emoji buttons
3. Optionally add a note about your day
4. Click "Plant My Mood" to save
5. Watch your new plant grow in the garden!

### Exploring Your Garden
1. Visit the Garden page to see all your plants
2. Use filters to view specific mood types
3. Search for specific entries
4. Switch between grid and list views
5. Sort entries by different criteria

### Tracking Your Progress
1. Check the Stats page for insights
2. View mood distribution and trends
3. Monitor your logging streak
4. Analyze patterns in your emotional journey

### Journaling Your Thoughts
1. Go to the Journal page
2. Click "Add Entry" to start writing
3. Select your mood for context
4. Write your thoughts and feelings
5. Save and reflect on your entries

## 🎯 Key Features

### Mood-Plant Mapping
- **Happy** → Sunflower 🌻
- **Excited** → Rose 🌹
- **Calm** → Lavender 💜
- **Neutral** → Fern 🌿
- **Confused** → Mushroom 🍄
- **Anxious** → Dandelion 🌼
- **Sad** → Bluebell 🔵
- **Angry** → Cactus 🌵

### Data Persistence
- All data stored locally in browser
- Automatic saving of preferences
- Export/import functionality
- No external dependencies

### Accessibility
- WCAG compliant color contrast
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Semantic HTML structure

## 🔧 Customization

### Adding New Moods
Edit the mood configurations in the context files to add new mood types and their corresponding plants.

### Styling
The app uses CSS variables for easy theming. Modify the color variables in `App.css` to create custom themes.

### Animations
Customize animations by modifying the Framer Motion configurations in each component.

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 🙏 Acknowledgments

- **Recharts** for beautiful chart components
- **Framer Motion** for smooth animations
- **Lucide** for modern icons
- **Inter Font** for beautiful typography

---

**My Mood Garden** - Nurturing your emotional well-being, one plant at a time. 🌱✨
