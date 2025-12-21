import { useEffect, useRef } from 'react';
import { useEscKey } from '../../hooks/useEscKey';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

interface VoiceCommand {
  keys: string[];
  action: () => void;
}
interface VoiceAssistantProps {
  className?: string;
  commands?: VoiceCommand[];
  onTranscript?: (text: string) => void;
}

export default function VoiceAssistant({ className, commands = [], onTranscript }: VoiceAssistantProps) {
    const { listening, transcript, start, stop, error } = useSpeechRecognition({
        onCommand: (text) => {
            for (const cmd of commands) {
                if (cmd.keys.some(k => text.includes(k))) {
                    cmd.action();
                    stop();
                    // 立即停止动画
                    if (animationRef.current) cancelAnimationFrame(animationRef.current);
                    animationRef.current = null;

                    // 清空canvas
                    if (canvasRef.current) {
                        const ctx = canvasRef.current.getContext('2d');
                        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                    }
                    // 清空文字显示
                    if (onTranscript) onTranscript('');

                    break;
                }
            }
        },
        onTranscript
    });

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(null);

    const toggleListening = () => {
        if (onTranscript) onTranscript('');
        start();
    };

    useEscKey(() => {
        stop();
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });

    useEffect(() => {
        if (!listening) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d')!;
        canvas.width = window.innerWidth;
        canvas.height = 100;

        let phase = 0;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'rgba(0, 123, 255, 0.3)';
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x++) {
                const y = 20 * Math.sin((x + phase) * 0.05) + 50;
                ctx.lineTo(x, y);
            }
            ctx.lineTo(canvas.width, canvas.height);
            ctx.lineTo(0, canvas.height);
            ctx.closePath();
            ctx.fill();
            phase += 2;
            animationRef.current = requestAnimationFrame(draw);
        };
        draw();
        return () => cancelAnimationFrame(animationRef.current!);
    }, [listening]);

    return (
        <>
            <button
                onClick={toggleListening}
                className={`border border-gray-300 rounded-4xl p-2 shadow-md transition-transform duration-150 ease-in-out active:translate-y-1 active:shadow-sm hover:bg-gray-100 ${className}`}
            >
                <img alt="voice-assistant" src="/voiceAssistant.png" />
            </button>

            {listening && (
                <>
                    <div className="fixed inset-0 bg-white/50 z-40"></div>
                    <div className="fixed inset-0 flex flex-col items-center justify-center z-50 pointer-events-none">
                        {error ? (
                            <span>识别失败，{error}</span>
                        ) : (
                            <>
                                <span className="text-black text-2xl font-bold p-4 whitespace-nowrap">
                                    {transcript || '正在朗读中...'}
                                </span>
                                <span className="text-black">（点击Esc结束）</span>
                            </>
                        )}
                    </div>
                    <canvas ref={canvasRef} className="fixed bottom-0 left-0 z-50 pointer-events-none" />
                </>
            )}
        </>
    );
}
