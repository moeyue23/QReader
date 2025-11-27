import { useEffect, useState } from 'react';

export function useGetVoices(){
    const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([]);
    useEffect(()=>{
        const handleVoicesChanged = () => setVoices(window.speechSynthesis.getVoices());

        handleVoicesChanged();// 尝试先获取
        window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
        return () => window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
    },[]);
    return { voices };
}