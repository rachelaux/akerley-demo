'use client';

import { useState, useEffect } from 'react';

interface SmartVoiceInputProps {
  onTranscript: (transcript: string) => void;
  isListening?: boolean;
  label?: string;
}

export default function SmartVoiceInput({ onTranscript, isListening: externalListening, label = "Fill Form with Voice" }: SmartVoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      setIsSupported(!!SpeechRecognition);
    }
  }, []);

  const startListening = () => {
    if (!isSupported) {
      alert('Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true; // Keep listening
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    let finalTranscript = '';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event: any) => {
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPiece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPiece + ' ';
        } else {
          interimTranscript += transcriptPiece;
        }
      }

      setTranscript(finalTranscript + interimTranscript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      if (event.error === 'no-speech') {
        // Don't show alert, just stop
        stopListening();
      } else if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please enable microphone permissions.');
      }
    };

    recognition.onend = () => {
      if (finalTranscript) {
        onTranscript(finalTranscript.trim());
      }
      setIsListening(false);
    };

    try {
      recognition.start();
      (window as any).currentRecognition = recognition;
    } catch (error) {
      console.error('Failed to start recognition:', error);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    const recognition = (window as any).currentRecognition;
    if (recognition) {
      recognition.stop();
    }
    setIsListening(false);
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-gray-300'}`}></div>
            <h3 className="text-lg font-semibold text-gray-900">
              {isListening ? 'Listening...' : label}
            </h3>
          </div>
          <p className="text-sm text-gray-600">
            {isListening
              ? 'Speak naturally about the job details. Click "Stop" when done.'
              : 'Click the microphone to describe the job details naturally, and we\'ll fill out the form for you.'
            }
          </p>
          {transcript && (
            <div className="mt-3 p-3 bg-white rounded border border-gray-200">
              <p className="text-sm text-gray-700 italic">"{transcript}"</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={isListening ? stopListening : startListening}
          disabled={!isSupported}
          className={`ml-4 flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            isListening
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`}
        >
          {isListening ? (
            <>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
              Stop
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Start
            </>
          )}
        </button>
      </div>

      {!isListening && (
        <div className="mt-4 pt-4 border-t border-blue-200">
          <p className="text-xs text-gray-500 font-medium mb-2">Example:</p>
          <p className="text-xs text-gray-600 italic">
            "This is for the West Chester Office Building. The customer is Chester Properties, contact person is John Smith.
            The site address is 123 Main Street West Chester Pennsylvania. Project manager is Sarah Johnson.
            The bid amount is one hundred twenty five thousand dollars. General contractor is ABC Construction..."
          </p>
        </div>
      )}
    </div>
  );
}
