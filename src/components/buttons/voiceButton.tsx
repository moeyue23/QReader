import { useState } from 'react';
import { useGetVoices } from '../../hooks/useGetVoices';

interface TimbreButtonProps {
  className?: string;
  onVoiceSelect:(voice: SpeechSynthesisVoice)=>void;
}

export default function VoiceButton({ className , onVoiceSelect  }: TimbreButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const {voices} = useGetVoices();
    const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice|null>(null);

    const handleOverlayClick = () => {
        setIsOpen(false); // 点击遮罩层关闭弹窗
    };
    const handleContentClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // 阻止点击弹窗内部内容时触发关闭
    };
    const handleVoice=(voice:SpeechSynthesisVoice)=>{
        setSelectedVoice(voice);
        onVoiceSelect(voice);
        setIsOpen(false);
    };

    return (
        <div>
            <button className={className} onClick={() => setIsOpen(true)}>
        调整音色
            </button>

            {isOpen && (
            //  遮罩层
                <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex justify-center items-center z-50" onClick={handleOverlayClick}>
                    {/* 弹窗内容 */}
                    <div className="max-h-[60vh] overflow-y-auto bg-white p-6 shadow-lg w-80 relative" onClick={handleContentClick}>
                        <h2 className="text-lg font-bold mb-4">音色调整</h2>
                        {voices.length===0?<p>空空如也</p>:
                            <ul>
                                {voices.map((v)=>
                                    <li key={v.name} onClick={()=>handleVoice(v)}  className={`cursor-pointer p-2 rounded hover:bg-blue-100 ${selectedVoice?.name === v.name ? 'bg-blue-200 font-bold' : '' }`}>{v.name}</li>)}
                            </ul>}
                    </div>
                </div>
            )}
        </div>
    );
}
