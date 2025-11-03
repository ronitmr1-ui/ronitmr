
import React, { useState, useRef, useCallback } from 'react';
import { analyzeVideoConnection } from '../services/geminiService';
import { VideoCameraIcon, StopIcon, SparklesIcon, ArrowPathIcon } from './Icons';

type Status = 'idle' | 'recording' | 'analyzing' | 'feedback';

const FRAME_COUNT = 10;
const RECORDING_DURATION_MS = 15000; // 15 seconds

const HumanConnectionPractice: React.FC = () => {
    const [status, setStatus] = useState<Status>('idle');
    const [feedback, setFeedback] = useState('');
    const [error, setError] = useState('');
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const streamRef = useRef<MediaStream | null>(null);

    const startCamera = useCallback(async () => {
        try {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("לא ניתן לגשת למצלמה. אנא בדקו את ההרשאות בדפדפן.");
            setStatus('idle');
        }
    }, []);

    const startRecording = useCallback(async () => {
        await startCamera();
        if (!streamRef.current) return;
        
        setStatus('recording');
        setError('');
        setFeedback('');
        recordedChunksRef.current = [];
        
        const recorder = new MediaRecorder(streamRef.current);
        mediaRecorderRef.current = recorder;
        
        recorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                recordedChunksRef.current.push(event.data);
            }
        };

        recorder.onstop = () => {
            analyzeRecording();
        };

        recorder.start();
        setTimeout(stopRecording, RECORDING_DURATION_MS);

    }, [startCamera]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && status === 'recording') {
            mediaRecorderRef.current.stop();
            setStatus('analyzing');
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
        }
    }, [status]);
    
    const analyzeRecording = async () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        if (blob.size === 0) {
            setError("הקלטה ריקה, אנא נסה שוב.");
            setStatus('idle');
            return;
        }

        const videoUrl = URL.createObjectURL(blob);
        const videoElement = document.createElement('video');
        videoElement.src = videoUrl;
        
        const frames: string[] = [];
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        videoElement.onloadeddata = async () => {
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;
            const duration = videoElement.duration;
            const interval = duration / FRAME_COUNT;

            for (let i = 0; i < FRAME_COUNT; i++) {
                videoElement.currentTime = i * interval;
                await new Promise(r => setTimeout(r, 200)); // wait for frame seek
                context?.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
                frames.push(canvas.toDataURL('image/jpeg'));
            }
            
            const aiFeedback = await analyzeVideoConnection(frames);
            setFeedback(aiFeedback);
            setStatus('feedback');
            URL.revokeObjectURL(videoUrl);
        };
    };

    const reset = () => {
        setStatus('idle');
        setFeedback('');
        setError('');
    }

    return (
        <div className="p-4 bg-gray-100 border border-gray-200 rounded-lg space-y-4">
            <div className="bg-black rounded-lg w-full aspect-video flex items-center justify-center overflow-hidden">
                <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover"></video>
            </div>

            {error && <p className="text-center text-red-500">{error}</p>}

            <div className="flex items-center justify-center space-x-4 space-x-reverse">
                {status === 'idle' && (
                    <button onClick={startRecording} className="flex items-center justify-center px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 transition">
                        <VideoCameraIcon className="w-6 h-6 ml-2" />
                        התחל תרגול (15 שניות)
                    </button>
                )}
                {status === 'recording' && (
                     <div className="text-center">
                        <p className="text-lg text-cyan-600 animate-pulse">מקליט...</p>
                        <p className="text-sm text-gray-600">הבט למצלמה, השתמש בחיוך ודבר בטבעיות.</p>
                    </div>
                )}
                 {status === 'analyzing' && (
                    <div className="text-center">
                        <p className="text-lg text-yellow-600 animate-pulse">מנתח משוב...</p>
                         <p className="text-sm text-gray-600">הבינה המלאכותית בוחנת את שפת הגוף שלך.</p>
                    </div>
                )}
                {status === 'feedback' && (
                     <button onClick={reset} className="flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition">
                        <ArrowPathIcon className="w-6 h-6 ml-2" />
                        תרגל שוב
                    </button>
                )}
            </div>

            {feedback && (
                <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
                    <h5 className="font-bold text-lg text-cyan-700 mb-2">משוב AI על חיבור אנושי:</h5>
                    <pre className="whitespace-pre-wrap text-gray-800 font-sans">{feedback}</pre>
                </div>
            )}
        </div>
    );
};

export default HumanConnectionPractice;