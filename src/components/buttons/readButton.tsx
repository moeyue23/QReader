import { toast } from 'react-toastify';
import { useTextToSpeech } from '../../hooks/useTextToSpeech';
import type { VoiceConfig } from '../../types/voiceConfig';

interface ReadButtonProps{
    className?:string;
    text?:string;
    config?:VoiceConfig;
}
export default function ReadButton({className , text , config}:ReadButtonProps) { 

    const { speak , stop ,isSpeaking} = useTextToSpeech();
    const handleClick = () =>{
        if (!config){
            toast.dismiss(); 
            toast.error('请先配置！');
            return;
        }
        if (!text){
            toast.dismiss(); 
            toast.error('请输入文本');
            return;
        }
        if (isSpeaking){
            stop();
        }
        speak(text,config);
    };    
    return (
        <button  className={`${isSpeaking ? 'bg-red-400' : 'bg-green-400'} ${className}`} onClick={handleClick}>{isSpeaking?'停止':'朗读'}</button>
    );
}