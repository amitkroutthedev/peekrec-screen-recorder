# PeekRec 📹

A modern, elegant screen recording application built with React and Vite. PeekRec allows you to capture your screen, application windows, or browser tabs with high-quality video output.

## ✨ Features

- **Multiple Recording Sources**: Record your entire screen, specific application windows, or browser tabs
- **High-Quality Output**: Captures video in 1920x1080 resolution at 30fps with VP9 codec
- **Audio Recording**: Includes system audio with noise suppression and echo cancellation
- **Real-time Timer**: Live recording duration display with visual indicators
- **Modern UI**: Beautiful gradient design with glassmorphism effects
- **Cross-Platform**: Works on Windows, macOS, and Linux
- **Browser-Based**: No installation required, runs directly in your browser

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Screen Capture API support
- Node.js 16+ (for development)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/amitkroutthedev/peekrec-screen-recorder.git
cd peekrec-screen-recorder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 🎯 Usage

### Recording Your Screen

1. **Choose Recording Source**:
   - **Entire Screen**: Records your complete desktop
   - **Application Window**: Records a specific application window
   - **Browser Tab**: Records a specific browser tab

2. **Start Recording**:
   - Click the "Start Recording" button
   - Select the screen/window/tab you want to record
   - Grant necessary permissions when prompted

3. **Monitor Recording**:
   - Watch the live timer showing recording duration
   - Recording indicator shows active status

4. **Stop Recording**:
   - Click the "Stop Recording" button
   - Or close the shared screen/window

5. **Download Your Video**:
   - Click "Download Video" to save the recording
   - Videos are saved in WebM format with VP9 codec

## 🛠️ Technical Details

### Technology Stack

- **Frontend**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.8
- **Icons**: Lucide React
- **Video Codec**: VP9 (WebM format)

### API Usage

PeekRec utilizes the following web APIs:

- **Screen Capture API**: For capturing screen content
- **MediaRecorder API**: For recording media streams
- **MediaDevices API**: For accessing media devices

### Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 72+ | ✅ Full Support |
| Firefox | 66+ | ✅ Full Support |
| Edge | 79+ | ✅ Full Support |
| Safari | 13+ | ⚠️ Limited Support |

## 📁 Project Structure

```
screen-recorder/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   └── ScreenRecorder.jsx  # Main recording component
│   ├── assets/            # Images and icons
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

#### ScreenRecorder.jsx

The main component that handles:
- Screen capture initialization
- Media recording controls
- Timer management
- File download functionality
- Error handling

### State Management

The application uses React hooks for state management:
- `useState` for component state
- `useRef` for DOM references and timers
- `useEffect` for cleanup and side effects

## 🎨 Customization

### Styling

The application uses Tailwind CSS with custom gradient backgrounds and glassmorphism effects. You can customize:

- Color schemes in the gradient classes
- Button styles and animations
- Layout spacing and sizing
- Typography and fonts

### Recording Options

Modify recording parameters in `getMediaConstraints()`:
- Video resolution (currently 1920x1080)
- Frame rate (currently 30fps)
- Audio settings (sample rate, echo cancellation)

## 🐛 Troubleshooting

### Common Issues

1. **"Failed to start recording" error**:
   - Ensure you're using a supported browser
   - Check if Screen Capture API is enabled
   - Grant necessary permissions when prompted

2. **No audio in recording**:
   - Verify system audio permissions
   - Check browser audio settings
   - Ensure microphone access is granted

3. **Poor video quality**:
   - Check your display resolution
   - Ensure stable internet connection
   - Close unnecessary applications

### Browser-Specific Notes

- **Chrome**: Best compatibility and performance
- **Firefox**: Good support, may have slight UI differences
- **Edge**: Full compatibility with Chromium engine
- **Safari**: Limited Screen Capture API support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the amazing UI library
- [Vite](https://vitejs.dev/) for the fast build tool
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons
- Web APIs for enabling screen capture functionality

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information
4. Include browser version and operating system details

---

**PeekRec** - Capture your world, one screen at a time! 🎬✨
