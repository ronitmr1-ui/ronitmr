
import React, { useState, useRef, useCallback } from 'react';
import { simulateAudienceReaction } from '../services/geminiService';
import { UsersIcon, StopIcon, SparklesIcon, DocumentTextIcon, ArrowPathIcon } from './Icons';

type Status = 'idle' | 'recording' | 'recorded' | 'analyzing' | 'feedback';

const FRAME_COUNT = 15;

const AudienceSimulator: React.FC = () => {
    const [status, setStatus] = useState<Status>('idle');
    const [feedback, setFeedback] = useState('');
    const [error, setError] = useState('');
    const [transcription, setTranscription] = useState('');
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const streamRef = useRef<MediaStream | null>(null);

    const startCamera = useCallback(async (withAudio = false) => {
        try {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: withAudio });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            return stream;
        } catch (err) {
            console.error("Error accessing media devices:", err);
            setError("לא ניתן לגשת למצלמה ולמיקרופון. אנא בדקו את ההרשאות בדפדפן.");
            setStatus('idle');
            return null;
        }
    }, []);
    
    // Preview camera on idle
    React.useEffect(() => {
        if (status === 'idle') {
            startCamera(false);
        }
        return () => {
             if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
        }
    }, [status, startCamera]);


    const startRecording = useCallback(async () => {
        const stream = await startCamera(true);
        if (!stream) return;
        
        setStatus('recording');
        setError('');
        setFeedback('');
        setTranscription('');
        recordedChunksRef.current = [];
        
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        
        recorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                recordedChunksRef.current.push(event.data);
            }
        };

        recorder.onstop = () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
                streamRef.current = null;
            }
            if(videoRef.current) {
                const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
                videoRef.current.srcObject = null;
                videoRef.current.src = URL.createObjectURL(blob);
                videoRef.current.controls = true;
            }
            setStatus('recorded');
        };

        recorder.start();

    }, [startCamera]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && status === 'recording') {
            mediaRecorderRef.current.stop();
        }
    }, [status]);
    
    const handleAnalysis = async () => {
        if (!transcription.trim()){
            setError("יש להזין תמלול של הנאום.");
            return;
        }
        setStatus('analyzing');
        setError('');

        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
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
                await new Promise(r => setTimeout(r, 200)); 
                context?.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
                frames.push(canvas.toDataURL('image/jpeg'));
            }
            
            const aiFeedback = await simulateAudienceReaction(transcription, frames);
            setFeedback(aiFeedback);
            setStatus('feedback');
            URL.revokeObjectURL(videoUrl);
        };
    };

    const reset = () => {
        setStatus('idle');
        setFeedback('');
        setError('');
        setTranscription('');
        if(videoRef.current) {
            videoRef.current.src = "";
            videoRef.current.srcObject = null;
            videoRef.current.controls = false;
        }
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
                        <UsersIcon className="w-6 h-6 ml-2" />
                        התחל נאום מול קהל וירטואלי
                    </button>
                )}
                {status === 'recording' && (
                    <button onClick={stopRecording} className="flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition animate-pulse">
                        <StopIcon className="w-6 h-6 ml-2" />
                        סיים נאום
                    </button>
                )}
                 {(status === 'recorded' || status === 'analyzing' || status === 'feedback') && (
                     <button onClick={reset} className="flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition">
                        <ArrowPathIcon className="w-6 h-6 ml-2" />
                        התחל מחדש
                    </button>
                )}
            </div>
             <p className="text-center text-gray-600">
                {status === 'idle' && 'התמקם מול המצלמה והתכונן לנאום.'}
                {status === 'recording' && 'הנאום שלך מוקלט...'}
                {status === 'recorded' && 'ההקלטה הסתיימה. כעת תמלל את הנאום וקבל משוב.'}
            </p>

            {status === 'recorded' && (
                <div className="space-y-4 pt-4 border-t border-gray-200">
                    <div>
                        <label className="flex items-center text-lg font-semibold text-cyan-600 mb-2">
                        <DocumentTextIcon className="w-5 h-5 ml-2" />
                        תמלול הנאום
                        </label>
                        <textarea
                        className="w-full h-32 p-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                        placeholder="כתבו או הדביקו כאן את תמלול הנאום שלכם..."
                        value={transcription}
                        onChange={(e) => setTranscription(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleAnalysis}
                        disabled={!transcription}
                        className="w-full flex items-center justify-center px-4 py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-300"
                    >
                        <SparklesIcon className="w-5 h-5 ml-2" />
                        הפעל סימולציה וקבל משוב
                    </button>
                </div>
            )}
             {status === 'analyzing' && (
                <div className="text-center">
                    <p className="text-lg text-yellow-600 animate-pulse">הקהל הווירטואלי צופה ומגיב...</p>
                    <p className="text-sm text-gray-600">זה עשוי לקחת רגע.</p>
                </div>
            )}
            {status === 'feedback' && feedback && (
                <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
                    <h5 className="font-bold text-lg text-cyan-700 mb-2">דוח סימולציית קהל:</h5>
                    <pre className="whitespace-pre-wrap text-gray-800 font-sans">{feedback}</pre>
                </div>
            )}
        </div>
    );
};

export default AudienceSimulator;