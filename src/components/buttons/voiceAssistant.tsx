import { useState, useEffect, useRef } from 'react';
import { useEscKey } from '../../hooks/useEscKey';

interface VoiceAssistantProps {
  className?: string;
}

export default function VoiceAssistant({ className }: VoiceAssistantProps) {
    const [listening, setListening] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(null);

    const toggleListening = () => {
        setListening((prev) => !prev);
    };

    useEscKey(() => {
        setListening(false);
        if(document.activeElement instanceof HTMLElement) document.activeElement.blur();
    });


    // 绘制波浪动画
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

        return () => {
            cancelAnimationFrame(animationRef.current!);
        };
    }, [listening]);

    return (
        <>
            {/* 语音按钮 */}
            <button
                onClick={toggleListening}
                className={`border border-gray-300 rounded-4xl p-2 shadow-md transition-transform duration-150 ease-in-out active:translate-y-1 active:shadow-sm hover:bg-gray-100 ${className}`}
            >
                <img alt="voice-assistant" src="/voiceAssistant.png" />
            </button>

            {/* 遮罩 + 提示 + 波浪 */}
            {listening && (
                <>
                    {/* 遮罩 */}
                    <div className="fixed inset-0 bg-white/50 z-40"></div>

                    {/* 顶部提示 */}
                    <div className="fixed inset-0 flex flex-col items-center justify-center z-50 pointer-events-none">
                        <span className="text-black text-2xl font-bold p-4">
                        正在朗读中...
                        </span>
                        <span className="text-black ">（点击Esc结束）</span>
                    </div>


                    {/* 波浪动画 */}
                    <canvas
                        ref={canvasRef}
                        className="fixed bottom-0 left-0 z-50 pointer-events-none"
                    />
                </>
            )}
        </>
    );
}
