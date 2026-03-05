# Visu3D - 3D Graphics Visualization App

A modern, interactive 3D graphics application that allows users to manipulate cameras, objects, and scenes in real-time through an intuitive web interface. Built with React, Three.js, and modern web technologies.

## 🌟 Features

### Interactive 3D Scene
- **Real-time 3D rendering** with WebGL acceleration
- **Smooth animations** and transitions
- **Professional lighting** and material systems
- **Grid overlay** and environment mapping

### Camera Controls
- **Flexible camera positioning** with X, Y, Z coordinates
- **Multiple view modes**: Free camera and Camera POV
- **Quick view presets**: Front, Back, Left, Right, Top, Bottom
- **Zoom controls** with smooth scaling
- **Camera model visualization** (toggleable)

### Object Manipulation
- **Main Object Controls**:
  - Position, rotation, and scale transformations
  - Axis mirroring capabilities
  - Multi-colored face materials
  - Animation controls with speed adjustment
- **Background Object Controls**:
  - Multiple geometry types (Plane, Sphere, Cylinder)
  - Opacity and transparency controls
  - Independent transformation controls

### Scene Management
- **Preset Configurations**: Default, Top-Down, Isometric, Side View
- **Save/Load functionality** for custom configurations
- **Reset controls** for individual objects or entire scene
- **Real-time parameter display** with visual feedback

### User Experience
- **Responsive design** that works on desktop and mobile
- **Dark/Light theme support** with system preference detection
- **Intuitive controls** with sliders, inputs, and toggles
- **Toast notifications** for user feedback
- **Frosted glass UI** with modern aesthetics

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Three.js** - 3D graphics rendering engine
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers and abstractions

### UI/UX
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Modern, accessible component library
- **Lucide React** - Beautiful, customizable icons
- **Zustand** - Lightweight state management
- **React Hook Form** - Efficient form handling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd visu3d-app
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client && npm install
   
   # Install server dependencies
   cd ../server && npm install
   ```

3. **Environment Configuration**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=3000
   DATABASE_URL=mongodb://localhost:27017/visu3d
   JWT_SECRET=your_jwt_secret_here
   REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
   ```

4. **Start the application**
   ```bash
   # From the root directory
   npm run start
   ```

   This will start both the client (port 5173) and server (port 3000) concurrently.

## 🎮 Usage

### Basic Navigation
1. **3D Viewport**: The main area displays your 3D scene
2. **Control Panel**: Right sidebar contains all manipulation controls
3. **Quick View Controls**: Top-right corner for rapid view changes

### Camera Controls
- Use the **Camera Controls** section to adjust position and zoom
- Toggle between **Free View** and **Camera POV** modes
- Click **Quick View** buttons for instant perspective changes

### Object Manipulation
- **Position**: Use sliders to move objects in 3D space
- **Rotation**: Rotate objects around X, Y, Z axes
- **Scale**: Resize objects uniformly or per axis
- **Mirror**: Flip objects across different axes

### Scene Presets
- Choose from predefined scene configurations
- Save your current setup as a custom preset
- Reset individual objects or the entire scene

## 🏗️ Project Structure