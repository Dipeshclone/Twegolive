# TwegoLive - React Native Expo Social Media App

A modern social media application built with React Native Expo, featuring Posts and Reels functionality similar to Instagram/TikTok. The app includes authentication, video playback, and interactive social features.

##  Features

- **Splash Screen**: Beautiful loading screen on app startup
- **Language Selection**: Multi-language support with flag emojis
- **Authentication**: Login system with Redux state management
- **Posts Feed**: Social media posts with likes and comments
- **Reels**: Short vertical videos with swipeable feed (TikTok-style)
- **Video Playback**: Auto-play, pause/resume functionality
- **Cloud Storage**: AWS S3 and Buddy CDN integration ready
- **Database**: MongoDB integration ready
- **Navigation**: Stack and bottom tab navigation
- **State Management**: Redux Toolkit for global state

##  App Flow

`
Splash Screen  Language Selection  Login Screen  Main App (Posts & Reels)
`

##  Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **Redux Toolkit** - State management
- **React Navigation** - Navigation library
- **Expo AV** - Video playback
- **Expo Media Library** - Camera and media access
- **Styled Components** - CSS-in-JS styling
- **MongoDB** - Database (ready for integration)
- **AWS S3** - Cloud storage (ready for integration)
- **Buddy CDN** - CDN service (ready for integration)

##  Project Structure

`
TwegoLive/
 src/
    components/          # Reusable UI components
       VideoReel.tsx    # Video player component
       ReelActions.tsx  # Like, comment, share buttons
       LikeButton.tsx   # Animated like button
       CommentSection.tsx # Comments display and input
    constants/           # App constants and configuration
       index.ts        # Colors, fonts, API endpoints
    navigation/          # Navigation setup
       AppNavigator.tsx # Main app navigation
       AuthNavigator.tsx # Authentication flow
       MainNavigator.tsx # Bottom tab navigation
    redux/              # State management
       store.ts        # Redux store configuration
       authSlice.ts    # Authentication state
       reelsSlice.ts   # Reels state management
    screens/            # App screens
       SplashScreen.tsx # Loading screen
       LanguageScreen.tsx # Language selection
       Auth/
          LoginScreen/
              LoginScreen.tsx
              LoginScreen.style.ts
       Main/
           PostScreen/
              PostScreen.tsx
              PostScreen.style.ts
           ReelsScreen/
               ReelsScreen.tsx
               ReelsScreen.style.ts
    utility/            # Utility functions
        dbUtils.ts      # MongoDB operations
        storageUtils.ts # Cloud storage operations
 .env                    # Environment variables
 babel.config.js         # Babel configuration
 package.json           # Dependencies
 README.md              # This file
`

##  Quick Start

### Prerequisites

- **Node.js** (v18.20.4 or higher recommended)
- **npm** or **yarn**
- **Expo CLI** (will be installed automatically)
- **Expo Go app** on your mobile device (for testing)

### Step 1: Clone and Install

`ash
# Navigate to project directory
cd TwegoLive

# Install dependencies
npm install

# Install Expo CLI globally (if not already installed)
npm install -g @expo/cli
`

### Step 2: Environment Setup

Create a .env file in the root directory with the following variables:

`env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/twegolive

# AWS S3 Configuration
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_S3_BUCKET=twegolive-videos

# Buddy CDN Configuration
BUDDY_CDN_KEY=your_buddy_cdn_key

# API Configuration
API_BASE_URL=http://localhost:3000/api
`

### Step 3: Run the Application

`ash
# Start the development server
npx expo start

# Alternative commands:
npm start
# or
expo start
`

### Step 4: Test on Device

1. **Install Expo Go** on your mobile device from App Store/Play Store
2. **Scan the QR code** displayed in the terminal/browser
3. **Wait for the app to load** on your device

##  Testing the App

### Authentication Flow
1. **Splash Screen** - App shows TwegoLive branding for 2 seconds
2. **Language Selection** - Choose your preferred language
3. **Login Screen** - Enter any email and password (mock authentication)
4. **Main App** - Access Posts and Reels tabs

### Posts Tab
- View social media posts
- See author information and timestamps
- Interact with like, comment, and share buttons
- Pull down to refresh posts

### Reels Tab
- Swipe vertically to navigate between reels
- Tap videos to play/pause
- Use action buttons (like, comment, share)
- Upload button for future video uploads

##  Development Commands

`ash
# Start development server
npx expo start

# Start with cleared cache
npx expo start --clear

# Run on Android
npx expo start --android

# Run on iOS (requires macOS)
npx expo start --ios

# Run on web
npx expo start --web

# Build for production
npx expo build

# Eject to bare React Native (advanced)
npx expo eject
`

##  Troubleshooting

### Common Issues and Solutions

#### 1. Metro Bundler Issues
`ash
# Clear Metro cache
npx expo start --clear

# Reset Metro cache
npx expo r -c
`

#### 2. Node Version Warnings
- The app works with Node v18.20.4 despite warnings
- For best performance, upgrade to Node v20+ if possible

#### 3. Gesture Handler Issues
`ash
# Reinstall gesture handler
npm uninstall react-native-gesture-handler
npm install react-native-gesture-handler
`

#### 4. Video Playback Issues
- Ensure you have a stable internet connection
- Check if the video URLs are accessible
- Restart the development server

#### 5. Navigation Issues
- Clear app data and restart
- Check Redux state in debugger
- Verify screen names in constants

##  Mock Data

The app currently uses mock data for testing:

### Authentication
- **Any email/password combination** will work
- User data is stored in Redux state
- No real API calls required

### Reels
- **3 sample reels** with real video URLs
- **Google sample videos** for testing
- **Mock interactions** (likes, comments, shares)

### Posts
- **Sample posts** with author information
- **Mock engagement** data
- **Realistic timestamps**

##  Production Setup

### Backend Development
1. **Create API endpoints** for authentication
2. **Set up MongoDB** database
3. **Implement JWT** token authentication
4. **Create user management** system

### Cloud Storage
1. **Configure AWS S3** bucket
2. **Set up Buddy CDN** account
3. **Implement file upload** functionality
4. **Add video processing** pipeline

### Database Integration
1. **Connect to MongoDB** using provided utilities
2. **Create collections** for users, posts, reels
3. **Implement CRUD operations**
4. **Add data validation**

### Real Features
1. **Camera integration** for video recording
2. **Push notifications** for engagement
3. **User profiles** and settings
4. **Search functionality**
5. **Real-time messaging**

##  Performance Optimization

### Video Playback
- Videos are preloaded for smooth playback
- Lazy loading for better performance
- Error handling for failed loads
- Fallback to thumbnails

### State Management
- Redux Toolkit for efficient state updates
- Memoized selectors for performance
- Proper error boundaries

### Navigation
- Lazy loading of screens
- Optimized navigation transitions
- Proper screen lifecycle management

##  Testing

### Manual Testing Checklist
- [ ] App launches without errors
- [ ] Splash screen displays correctly
- [ ] Language selection works
- [ ] Login with any credentials works
- [ ] Navigation between tabs works
- [ ] Posts display correctly
- [ ] Reels play videos properly
- [ ] Swipe gestures work in reels
- [ ] Action buttons respond correctly
- [ ] App handles errors gracefully

### Automated Testing (Future)
- Unit tests for components
- Integration tests for Redux
- E2E tests for user flows
- Performance testing

##  Contributing

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Test thoroughly**
5. **Submit a pull request**

### Code Style
- Use TypeScript for type safety
- Follow React Native best practices
- Use Redux Toolkit patterns
- Maintain consistent naming conventions

##  License

This project is licensed under the MIT License.

##  Support

### Getting Help
- Check the troubleshooting section above
- Review the code comments
- Check Expo documentation
- React Navigation documentation

### Common Resources
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Expo AV](https://docs.expo.dev/versions/latest/sdk/av/)

##  Roadmap

### Phase 1: Core Features 
- [x] Basic app structure
- [x] Authentication flow
- [x] Posts functionality
- [x] Reels functionality
- [x] Navigation system

### Phase 2: Backend Integration
- [ ] Real API endpoints
- [ ] Database integration
- [ ] Cloud storage setup
- [ ] Real authentication

### Phase 3: Advanced Features
- [ ] Camera integration
- [ ] Push notifications
- [ ] User profiles
- [ ] Search functionality
- [ ] Real-time features

### Phase 4: Production
- [ ] Performance optimization
- [ ] Security hardening
- [ ] App store preparation
- [ ] Analytics integration

---

**Built with  using React Native Expo**

For questions or support, please refer to the documentation or create an issue in the repository.
