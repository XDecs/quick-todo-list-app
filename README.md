<<<<<<< HEAD
# Quick Todo List App - Student Learning Project

Welcome to the **Quick Todo List App** - a beginner-friendly React Native project using Expo! This repository is designed to help students learn mobile app development with React Native and Expo Go.

## 🎯 Project Overview

This is a simple todo list application built with:
- **React Native** - Cross-platform mobile development framework
- **Expo** - Development platform and tools for React Native
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library for React Native apps

## 📋 Features

- ✅ Create and manage todo items
- 📱 Cross-platform (iOS & Android)
- 🎨 Modern UI with React Native components
- 📅 Calendar integration
- 🔐 Authentication screens (placeholder)

## 🚀 Prerequisites

Before you start, make sure you have the following installed:

### Required Software

1. **Node.js** (v18.20.4 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Expo CLI**
   ```bash
   npm install -g @expo/cli
   ```

4. **Expo Go App** (on your mobile device)
   - **iOS**: Download from [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - **Android**: Download from [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Development Tools (Recommended)

1. **Visual Studio Code** with extensions:
   - ES7+ React/Redux/React-Native snippets
   - React Native Tools
   - TypeScript Importer

2. **Git** for version control
   - Download from [git-scm.com](https://git-scm.com/)

## 🛠️ Getting Started

### 1. Fork and Clone the Repository

1. **Fork this repository** by clicking the "Fork" button in the top-right corner
2. **Clone your fork** to your local machine:
   ```bash
   git clone https://github.com/YOUR_USERNAME/quick-todo-list-app.git
   cd quick-todo-list-app
   ```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npx expo start -c
```

The `-c` flag clears the Metro bundler cache, which is recommended when starting fresh.

### 4. Run on Your Device

1. Open the **Expo Go** app on your mobile device
2. Scan the QR code displayed in your terminal or browser
3. The app will load on your device!

### 5. Alternative: Run on Simulator

- **iOS Simulator**: Press `i` in the terminal (requires Xcode on macOS)
- **Android Emulator**: Press `a` in the terminal (requires Android Studio)

## 📁 Project Structure

```
quick-todo-list-app/
├── assets/                 # Images, icons, and other static assets
├── src/
│   ├── components/         # Reusable React components
│   │   └── LoadingSpinner.tsx
│   ├── context/           # React Context for state management
│   │   └── AuthContext.tsx
│   ├── data/              # Mock data and constants
│   │   └── mockData.ts
│   └── screens/           # App screens/pages
│       ├── ActivitiesScreen.tsx
│       ├── CalendarScreen.tsx
│       └── LoginScreen.tsx
├── App.tsx                # Main app component
├── app.json               # Expo configuration
├── babel.config.js        # Babel configuration
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

## 🎓 Learning Objectives

By working with this project, you will learn:

1. **React Native Fundamentals**
   - Components and JSX
   - Props and State
   - Styling with StyleSheet

2. **Expo Development**
   - Expo CLI usage
   - Device testing with Expo Go
   - Asset management

3. **Navigation**
   - Stack navigation
   - Tab navigation
   - Screen transitions

4. **TypeScript**
   - Type definitions
   - Interface creation
   - Type safety benefits

## 🐛 Common Issues and Solutions

### Issue: Metro bundler cache errors
**Solution**: Always use `npx expo start -c` to clear the cache

### Issue: Dependencies not found
**Solution**: Delete `node_modules` and run `npm install` again

### Issue: App not loading on device
**Solution**: 
- Ensure your device and computer are on the same WiFi network
- Try restarting the Expo development server

### Issue: TypeScript errors
**Solution**: Make sure all imports are properly typed and dependencies are installed

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Guide](https://reactnavigation.org/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

Since this is a learning project:

1. **Fork** the repository to your GitHub account
2. Create a new branch for your features: `git checkout -b feature-name`
3. Make your changes and commit them: `git commit -m "Add new feature"`
4. Push to your fork: `git push origin feature-name`
5. Create a Pull Request to the main repository

## 📝 Assignment Ideas

Here are some ideas to extend this project:

1. **Add New Features**
   - Delete completed todos
   - Edit existing todos
   - Add categories or tags
   - Set due dates

2. **Improve UI/UX**
   - Add animations
   - Implement dark mode
   - Add haptic feedback
   - Improve accessibility

3. **Add Functionality**
   - Local storage with AsyncStorage
   - Push notifications
   - Data synchronization
   - User authentication

## 🆘 Getting Help

If you run into issues:

1. Check the [Common Issues](#-common-issues-and-solutions) section above
2. Search existing [GitHub Issues](https://github.com/XDecs/quick-todo-list-app/issues)
3. Create a new issue with:
   - Your operating system
   - Node.js version
   - Exact error message
   - Steps to reproduce the issue

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Happy Coding! 🚀**

Remember: The best way to learn is by experimenting and building. Don't be afraid to break things - that's how you learn!
=======
# quick-todo-list-app
This is a begginer project for students, they can start exploring Expo Go + React Native
>>>>>>> e1a3ad54ea5cc9d9b9351ce0d50eca42b888dd3a
