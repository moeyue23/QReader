export type VoiceConfig = {
    lang?:string|null;
    rate?:number|null;
    pitch?:number|null;
    volume?:number|null;
    voice?:SpeechSynthesisVoice|null;
}