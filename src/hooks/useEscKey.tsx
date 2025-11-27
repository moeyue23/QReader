import { useEffect } from 'react';

export function useEscKey(callback:()=>void){
    useEffect(()=>{
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') callback();
        };
        window.addEventListener('keydown', handler);
        return ()=>{ window.removeEventListener('keydown', handler); };
    },[callback]);
}