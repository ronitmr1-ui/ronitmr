
import React, { useState, useRef, useCallback } from 'react';
import { getSpeechFeedback } from '../services/geminiService';
import { MicrophoneIcon, StopIcon, PlayIcon, SparklesIcon, DocumentTextIcon } from './Icons';

type RecordingStatus = 'idle' | 'recording' | 'recorded' | 'transcribing';

const Recorder: React.FC = () => {
  const [status, setStatus] = useState<RecordingStatus>('idle');
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [transcription, setTranscription] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        setStatus('recorded');
        stream.getTracks().forEach(track => track.stop()); // Stop microphone access
      };

      mediaRecorderRef.current.start();
      setStatus('recording');
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("לא ניתן לגשת למיקרופון. אנא בדקו את ההרשאות בדפדפן.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && status === 'recording') {
      mediaRecorderRef.current.stop();
    }
  }, [status]);

  const handleGetFeedback = async () => {
    setIsLoading(true);
    setFeedback('');
    const aiFeedback = await getSpeechFeedback(transcription);
    setFeedback(aiFeedback);
    setIsLoading(false);
  };
  
  const reset = () => {
      setStatus('idle');
      setAudioURL(null);
      setTranscription('');
      setFeedback('');
  }

  return (
    <div className="p-4 bg-gray-100 border border-gray-200 rounded-lg space-y-4">
      <div className="flex items-center justify-center space-x-4 space-x-reverse">
        {status === 'idle' && (
          <button onClick={startRecording} className="flex items-center justify-center w-24 h-24 bg-red-600 rounded-full text-white hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg">
            <MicrophoneIcon className="w-10 h-10" />
          </button>
        )}
        {status === 'recording' && (
          <button onClick={stopRecording} className="flex items-center justify-center w-24 h-24 bg-gray-400 rounded-full text-white animate-pulse">
            <StopIcon className="w-10 h-10" />
          </button>
        )}
        {['recorded', 'transcribing'].includes(status) && audioURL && (
          <>
            <audio controls src={audioURL} className="flex-grow"></audio>
            <button onClick={reset} className="px-4 py-2 bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition">הקלט מחדש</button>
          </>
        )}
      </div>
      <p className="text-center text-gray-600">
        {status === 'idle' && 'לחצו כדי להתחיל להקליט.'}
        {status === 'recording' && 'מקליט... לחצו כדי לעצור.'}
        {status === 'recorded' && 'ההקלטה מוכנה. כעת תמללו את דבריכם.'}
      </p>

      {['recorded', 'transcribing'].includes(status) && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          <div>
            <label className="flex items-center text-lg font-semibold text-cyan-600 mb-2">
              <DocumentTextIcon className="w-5 h-5 ml-2" />
              תמלול ההקלטה
            </label>
            <textarea
              className="w-full h-32 p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
              placeholder="כתבו כאן את מה שאמרתם בהקלטה..."
              value={transcription}
              onChange={(e) => setTranscription(e.target.value)}
            />
          </div>
          <button
            onClick={handleGetFeedback}
            disabled={isLoading || !transcription}
            className="w-full flex items-center justify-center px-4 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-300"
          >
            <SparklesIcon className="w-5 h-5 ml-2" />
            {isLoading ? 'מעבד משוב...' : 'קבל משוב AI'}
          </button>
        </div>
      )}

      {feedback && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
          <h5 className="font-bold text-lg text-cyan-700 mb-2">משוב AI:</h5>
          <pre className="whitespace-pre-wrap text-gray-800 font-sans">{feedback}</pre>
        </div>
      )}
    </div>
  );
};

export default Recorder;