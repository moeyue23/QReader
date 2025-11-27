import { useState } from 'react';
import type { VoiceConfig } from '../types/voiceConfig';
import { toast } from 'react-toastify';

export function useTextToSpeech(){
    const [isSpeaking,setIsSpeaking] = useState(false);

    const speak = (text?:string,config?:VoiceConfig) =>{
        if (!text) return;
        if (!config?.voice) {
            toast.error('请先选择音色');
        }
        const synth = window.speechSynthesis;//用于语音合成的对象

        const utterance = new SpeechSynthesisUtterance (text);
        utterance.lang = config?.lang??'en';//语言
        utterance.rate = config?.rate??1;//语速
        utterance.pitch = config?.pitch??1;//语调
        utterance.volume = config?.volume??1;//音量
        utterance.voice = config?.voice ?? null;//音色

        utterance.onend = () => {
            setIsSpeaking(false);
        };
        utterance.onerror = () => {
            setIsSpeaking(false);
        };

        setIsSpeaking(true);
        synth.speak(utterance);
    };
    const stop = ()=>{
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };
    return { speak , stop , isSpeaking } ;
   
}