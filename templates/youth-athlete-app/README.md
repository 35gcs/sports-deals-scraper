# Youth Athlete Development App (Expo + Firebase)

This template scaffolds a minimal Expo + TypeScript application that follows the prompt for a youth athlete development MVP. It includes navigation, mocked computer vision, Firebase integration stubs, sample data, and utility logic for streaks and weekly summaries.

## Folder structure
```
templates/youth-athlete-app/
├── App.tsx
├── app.config.ts
├── package.json
├── src
│   ├── context
│   │   └── AuthContext.tsx
│   ├── data
│   │   ├── drills.ts
│   │   └── sessionTemplates.ts
│   ├── navigation
│   │   └── AppNavigator.tsx
│   ├── screens
│   │   ├── AthleteHomeScreen.tsx
│   │   ├── AthleteProgressScreen.tsx
│   │   ├── AuthScreen.tsx
│   │   ├── ParentHomeScreen.tsx
│   │   ├── SessionScreen.tsx
│   │   └── SessionSummaryScreen.tsx
│   ├── services
│   │   ├── firebase.ts
│   │   └── mockCv.ts
│   ├── utils
│   │   ├── sessionSelection.ts
│   │   ├── streak.ts
│   │   └── summary.ts
│   └── types.ts
└── tsconfig.json
```

## Setup
1. Install dependencies: `npm install`
2. Add your Firebase config in `src/services/firebase.ts` by filling in the placeholders and enabling Email/Password auth in the console.
3. Start the app: `npx expo start`

The template uses React Navigation for screen flow and keeps business logic in dedicated modules to simplify iteration.
