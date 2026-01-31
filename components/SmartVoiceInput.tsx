'use client';

import { useState, useEffect } from 'react';

interface SmartVoiceInputProps {
  onTranscript: (transcript: string) => void;
  isListening?: boolean;
  label?: string;
}

export default function SmartVoiceInput({ onTranscript, isListening: externalListening, label = "Fill form with voice" }: SmartVoiceInputProps) {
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

    recognition.continuous = true;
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
    <div 
      className="rounded-xl p-6 mb-6"
      style={{ 
        background: isListening ? 'var(--orange-50)' : 'var(--navy-50)',
        border: `1px solid ${isListening ? 'var(--orange-200)' : 'var(--navy-200)'}`
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ 
                background: isListening ? 'var(--error)' : 'var(--neutral-400)',
                animation: isListening ? 'pulse 1.5s infinite' : 'none'
              }}
            />
            <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
              {isListening ? 'Listening...' : label}
            </h3>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {isListening
              ? 'Speak naturally about the job details. Click "Stop" when done.'
              : 'Click the microphone to describe the job details naturally, and we\'ll fill out the form for you.'
            }
          </p>
          {transcript && (
            <div 
              className="mt-3 p-3 rounded-lg"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-sm italic" style={{ color: 'var(--text-secondary)' }}>"{transcript}"</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={isListening ? stopListening : startListening}
          disabled={!isSupported}
          className="ml-4 flex items-center gap-2 px-6 py-3 rounded-lg font-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: isListening ? 'var(--error)' : 'var(--navy-700)',
            color: 'white'
          }}
        >
          {isListening ? (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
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
        <div 
          className="mt-4 pt-4"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <p className="text-xs font-500 mb-2" style={{ color: 'var(--text-muted)' }}>Example:</p>
          <p className="text-xs italic" style={{ color: 'var(--text-secondary)' }}>
            "This is for the West Chester Office Building. The customer is Chester Properties, contact person is John Smith.
            The site address is 123 Main Street West Chester Pennsylvania. Project manager is Sarah Johnson.
            The bid amount is one hundred twenty five thousand dollars. General contractor is ABC Construction..."
          </p>
        </div>
      )}
    </div>
  );
}
