import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, Download, Monitor, Chrome, Grid2X2 } from 'lucide-react';

const ScreenRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [selectedSource, setSelectedSource] = useState('screen');
  const [error, setError] = useState('');
  
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getMediaConstraints = () => {
    const baseConstraints = {
      video: {
        mediaSource: selectedSource,
        width: { ideal: 1920 },
        height: { ideal: 1080 },
        frameRate: { ideal: 30 }
      },
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44100
      }
    };

    switch (selectedSource) {
      case 'screen':
        return {
          ...baseConstraints,
          video: {
            ...baseConstraints.video,
            mediaSource: 'screen'
          }
        };
      case 'window':
        return {
          ...baseConstraints,
          video: {
            ...baseConstraints.video,
            mediaSource: 'window'
          }
        };
      case 'tab':
        return {
          ...baseConstraints,
          video: {
            ...baseConstraints.video,
            mediaSource: 'tab'
          }
        };
      default:
        return baseConstraints;
    }
  };

  const startRecording = async () => {
    try {
      setError('');
      const constraints = getMediaConstraints();
      
      // Request screen capture
      const stream = await navigator.mediaDevices.getDisplayMedia(constraints);
      streamRef.current = stream;

      // Setup MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9'
      });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlob(blob);
        chunksRef.current = [];
      };

      // Handle stream ending (user stops sharing)
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        stopRecording();
      });

      mediaRecorder.start(1000); // Collect data every second
      setIsRecording(true);
      setRecordingTime(0);
      startTimer();

    } catch (err) {
      console.error('Error starting recording:', err);
      setError(`Failed to start recording: ${err.message}`);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      stopTimer();
      setIsRecording(false);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const downloadRecording = () => {
    if (recordedBlob) {
      const url = URL.createObjectURL(recordedBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `screen-recording-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const resetRecording = () => {
    setRecordedBlob(null);
    setRecordingTime(0);
    setError('');
  };

  const sourceOptions = [
    { value: 'screen', label: 'Entire Screen', icon: Monitor, description: 'Record your entire screen' },
    { value: 'window', label: 'Application Window', icon: Grid2X2, description: 'Record a specific window' },
    { value: 'tab', label: 'Browser Tab', icon: Chrome, description: 'Record a specific browser tab' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">PeekRec</h1>
          <p className="text-gray-300 text-lg">Record your screen, windows, or browser tabs with ease</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          {/* Source Selection */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-4">Choose Recording Source</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sourceOptions.map((option) => {
                const IconComponent = option.icon;
                return (
                  <button
                    key={option.value}
                   // onClick={() => setSelectedSource(option.value)}
                    disabled={isRecording}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedSource === option.value
                        ? 'border-blue-400 bg-blue-500/20 text-white'
                        : 'border-white/20 bg-white/5 text-gray-300 hover:border-white/40 hover:bg-white/10'
                    } ${isRecording ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <IconComponent className="w-8 h-8 mx-auto mb-2" />
                    <div className="text-sm font-medium">{option.label}</div>
                    <div className="text-xs opacity-75 mt-1">{option.description}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recording Controls */}
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-4 mb-6">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  disabled={!!recordedBlob}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200 shadow-lg"
                >
                  <Play className="w-6 h-6" />
                  <span>Start Recording</span>
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200 shadow-lg animate-pulse"
                >
                  <Square className="w-6 h-6" />
                  <span>Stop Recording</span>
                </button>
              )}
            </div>

            {/* Recording Timer */}
            {(isRecording || recordingTime > 0) && (
              <div className="text-2xl font-mono text-white mb-4">
                <span className={`${isRecording ? 'animate-pulse text-red-400' : 'text-green-400'}`}>
                  ⏺ {formatTime(recordingTime)}
                </span>
              </div>
            )}

            {/* Recording Status */}
            {isRecording && (
              <div className="text-green-400 font-medium mb-4 flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span>Recording in progress...</span>
              </div>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6">
              <p className="text-red-200 text-center">{error}</p>
            </div>
          )}

          {/* Download Controls */}
          {recordedBlob && (
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 text-center">Recording Complete!</h3>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={downloadRecording}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Video</span>
                </button>
                <button
                  onClick={resetRecording}
                  className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  <span>New Recording</span>
                </button>
              </div>
              <p className="text-gray-400 text-sm text-center mt-4">
                Video size: {(recordedBlob.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          {/* Browser Support Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              This app uses the Screen Capture API. Make sure you're using a modern browser like Chrome, Firefox, or Edge.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreenRecorder;