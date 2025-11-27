interface TextareaProps {
    placeholder:string;
    ref:React.Ref<HTMLTextAreaElement>;
}
export default function Textarea({placeholder ,ref}:TextareaProps){
    return (
        <textarea rows={15} placeholder={placeholder} ref={ref} className="resize-none w-[80vw] md:w-[40vw] p-2 border-2 border-gray-400 focus:border-blue-300 focus:outline-none bg-white rounded-xl placeholder-mono"></textarea>
    );
}