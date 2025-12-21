import { useEffect, useRef, useState } from 'react';

interface SpeechOptions {
  lang?: string;
  continuous?: boolean;
  interimResults?: boolean;
  onCommand?: (text: string) => void;   // 指令触发回调
  onTranscript?: (text: string) => void; // 实时文本回传
}

interface SpeechRecognitionState {
    listening: boolean;
    transcript: string;
    isFinal: boolean;
    start: () => void;  
    stop: () => void;
    error: string | null;
}

export function useSpeechRecognition({
    lang = 'zh-CN',
    continuous = true,
    interimResults = true,
    onCommand,
    onTranscript
}: SpeechOptions): SpeechRecognitionState {

    const [listening, setListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isFinal, setIsFinal] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const recognitionRef = useRef<SpeechRecognition | null>(null);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const isSupported = !!SpeechRecognition;

    useEffect(() => {
        if (!isSupported) return;

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.lang = lang;
        recognition.continuous = continuous;
        recognition.interimResults = interimResults;

        recognition.onstart = () => setListening(true);
        recognition.onend = () => setListening(false);

        recognition.onresult = (event) => {
            let interim = '';
            let final = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const text = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    final += text;
                } else {
                    interim += text;
                }
            }

            const currentTranscript = final || interim;
            setTranscript(currentTranscript);
            setIsFinal(!!final);

            onTranscript?.(currentTranscript);

            if (final && onCommand) {
                onCommand(final);
            }
        };

        recognition.onerror = (event) => {
            setError(event.error);
            setListening(false);
        };

        return () => {
            recognition.stop();
            recognitionRef.current = null;
        };
    }, [SpeechRecognition, continuous, interimResults, isSupported, lang,onTranscript,onCommand]);

    const start = () => recognitionRef.current?.start();
    const stop = () => recognitionRef.current?.stop();

    return { listening, transcript, isFinal, start, stop, error };
}
