interface UploadChatButtonProps {
    className?: string;
    onUpload: (content: string) => void;
}

export default function UploadChatButton({ className, onUpload }: UploadChatButtonProps) {
    const handleFileSelect = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.txt';

        input.onchange = () => {
            if (!input.files || input.files.length === 0) return;

            const file = input.files[0];
            const reader = new FileReader();

            reader.onload = () => {
                const content = reader.result as string;
                onUpload(content);      // ✅ 把文本内容传给父组件
            };

            reader.readAsText(file);
        };

        input.click();
    };

    return (
        <button
            className={`whitespace-nowrap text-center ${className}`}
            onClick={handleFileSelect}
        >
            上传聊天（txt）
        </button>
    );
}
