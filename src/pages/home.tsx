import Textarea from '../components/textarea';
import ReadButton from '../components/buttons/readButton';
import DropdownSlider from '../components/buttons/configsButton';
import { useRef, useState } from 'react';
import type { VoiceConfig } from '../types/voiceConfig';
import UploadChatButton from '../components/buttons/uploadChatButton';
import TimbreButton from '../components/buttons/voiceButton';
import VoiceAssistant from '../components/buttons/voiceAssistant';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { toast } from 'react-toastify';

export default function Home() {
    const [configs, setConfigs] = useState<VoiceConfig | null>(null);
    const [voiceText, setVoiceText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleUpload = (content: string) => {
        if (textareaRef.current) {
            textareaRef.current.value = content;
        }
    };

    const { speak, stop, isSpeaking } = useTextToSpeech();

    const doRead = () => {
        if (!configs) {
            toast.dismiss();
            toast.error('请先配置！');
            return;
        }
        const text = voiceText || textareaRef.current?.value;
        if (!text) {
            toast.dismiss();
            toast.error('请输入文本');
            return;
        }
        if (isSpeaking) stop();
        speak(text, configs);
    };

    const adjustVolume = (delta: number) => {
        setConfigs(prev =>
            prev ? { ...prev, volume: Math.min(Math.max((prev.volume ?? 50) + delta, 0), 100) } : prev
        );
    };

    const adjustRate = (delta: number) => {
        setConfigs(prev =>
            prev ? { ...prev, rate: Math.min(Math.max((prev.rate ?? 50) + delta, 0), 100) } : prev
        );
    };

    const commands = [
        { keys: ['朗读文本', '朗读'], action: doRead },
        { keys: ['快一点', '变快', '语速增加'], action: () => adjustRate(10) },
        { keys: ['慢一点', '变慢', '语速减小'], action: () => adjustRate(-10) },
        { keys: ['大声', '增大音量', '音量提高'], action: () => adjustVolume(10) },
        { keys: ['小声', '减小音量', '音量减小'], action: () => adjustVolume(-10) }
    ];

    return (
        <div className="w-full h-full bg-gray-50 flex justify-center">
            <div className="max-w-2xl w-full p-4 h-full justify-center">
                <div className="flex flex-col items-center justify-center p-4 gap-2">
                    <VoiceAssistant
                        className="absolute bottom-6 right-6"
                        commands={commands}
                        onTranscript={setVoiceText}
                    />
                    <h2 className="text-left text-2xl font-bold">文字朗读</h2>
                    <Textarea placeholder="请输入文本..." ref={textareaRef} />
                    <h2 className="text-left text-2xl font-bold">聊天朗读</h2>
                    <UploadChatButton className="h-10 rounded text-white font-bold bg-purple-400" onUpload={handleUpload} />
                    <div>食用方法：</div>
                </div>

                <div className="flex justify-center">
                    <ReadButton text={voiceText || textareaRef.current?.value} config={configs!} className="w-20 h-10 rounded text-white font-bold" />
                    <DropdownSlider
                        className="w-24 h-10 rounded text-white font-bold bg-blue-400 whitespace-nowrap focus:outline-none focus:ring-0"
                        options={[
                            { label: '音量', value: 50, min: 0, max: 100 },
                            { label: '语调', value: 70, min: 0, max: 100 },
                            { label: '语速', value: 30, min: 0, max: 100 }
                        ]}
                        onChange={values =>
                            setConfigs(prev => ({
                                ...prev,
                                volume: values['音量'],
                                pitch: values['语调'],
                                rate: values['语速']
                            }))
                        }
                    />
                    <TimbreButton className="w-20 h-10 rounded text-white font-bold bg-pink-400" onVoiceSelect={voice => setConfigs(prev => ({ ...prev, voice }))} />
                </div>
            </div>
        </div>
    );
}
