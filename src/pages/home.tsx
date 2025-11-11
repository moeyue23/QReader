import Textarea from "../components/textarea";
import ReadButton from "../components/buttons/readButton";
import DropdownSlider from "../components/buttons/configsButton";
import { useRef, useState } from "react";
import type { VoiceConfig } from "../types/voiceConfig";
import TimbreButton from "../components/buttons/voiceButton";

export default function Home(){
    //配置相关
    const [configs , setConfigs] = useState<VoiceConfig|null>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const text = textareaRef.current?.value??"请输入文本";

    return (
        <div className="w-screen h-full bg-gray-50 flex justify-center">
            <div className="max-w-2xl w-full p-4 h-full justify-center">
                <div className="flex flex-col items-center justify-center p-4 gap-2">
                    {/* 文本输入框 */}
                    <h2 className=" text-left text-2xl font-bold">文字朗读</h2>
                    <Textarea placeholder="我将踏上一段愉快的旅程......与你一同的旅程。无论何时......都与你在一起......" ref={textareaRef}/>
                    <h2 className=" text-left text-2xl font-bold">聊天朗读</h2>
                    <div>食用方法：</div>
                </div>
                <div className="flex justify-center">
                    <ReadButton className="w-20 h-10 rounded text-white font-bold " text={text} config={configs!}/>
                    <DropdownSlider className="w-24 h-10 rounded text-white font-bold bg-blue-400 whitespace-nowrap" options={ [{ label: "音量", value: 50, min: 0, max: 100 },
                        { label: "语音", value: 70, min: 0, max: 100 },
                        { label: "语速", value: 30, min: 0, max: 100 },]} onChange={ (values: { [key: string]: number }) => {
                        console.log("当前值:", values);}}/>
                    <TimbreButton className="w-20 h-10 rounded text-white font-bold bg-pink-400" onVoiceSelect={(voice)=>{setConfigs(prev=>{return {...prev , voice:voice } })}}/>
                </div>        
            </div>
        </div>
    )
}