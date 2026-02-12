# Special Olympics Registration Portal

A multi-step participant registration application built for Special Olympics Belgium events. This portal allows clubs to register their details, attendance for ceremonies, and manage participants with specific roles (Torch, Flag, Oath).

## Features

- **Multi-step Registration Flow**:
  1. **Club & Contact**: Capture club details and responsible person contact info.
  2. **Event & Attendance**: Track attendance for Opening/Closing ceremonies and participant counts.
  3. **Participants & Roles**: Add athletes and coaches, assign special roles (Torch, Flag, Oath), and manage specific details like Torch Run distance.
  4. **Review & Submit**: comprehensive summary of all entered data before submission.

- **Role Management**:
  - Assign roles like **Torch Bearer**, **Flag Bearer**, and **Oath Taker**.
  - **Torch Run**: Select preferred run distances (500m, 1km, 2km, 5km) or enter a custom distance.

- **Internationalization (i18n)**:
  - Full support for **English**, **Dutch (Nederlands)**, and **French (Français)**.

- **Validation**:
  - Real-time form validation ensuring all required fields (like email formats, birth dates, and required roles) are correct before proceeding.

- **Responsive Design**:
  - Built with Tailwind CSS for a modern, mobile-friendly interface.
  - Matches Special Olympics branding (Red/White/Black color scheme).

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate into the project directory:
   ```bash
   cd "IL Demo"
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

## Project Structure

```
src/
├── components/         # React components
│   ├── ui/             # Reusable UI components (Button, Input, etc.)
│   ├── LandingPage.tsx # Initial language selection screen
│   ├── Step1Club.tsx   # Club details form
│   ├── Step2...        # Other step components
│   └── ...
├── App.tsx             # Main application logic and state management
├── translations.ts     # Translation strings (EN, NL, FR)
├── types.ts            # TypeScript interfaces and types
└── ...
```
