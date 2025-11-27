import { useState, useRef, useEffect } from 'react';

interface OptionWithSlider {
  label: string;
  value: number;
  min?: number;
  max?: number;
}

interface DropdownSliderProps {
  className?: string;
  options: OptionWithSlider[];
  onChange: (values: { [key: string]: number }) => void;
}

export default function DropdownSlider({ className , options, onChange }: DropdownSliderProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [values, setValues] = useState<{ [key: string]: number }>(
        Object.fromEntries(options.map(opt => [opt.label, opt.value]))
    );

    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSliderChange = (label: string, newValue: number) => {
        setValues(prev => {
            const updated = { ...prev, [label]: newValue };
            onChange(updated);
            return updated;
        });
    };

    return (
        <div className="relative w-64" ref={dropdownRef}>
            <button
                className={className}
                onClick={() => setIsOpen(!isOpen)}
                onMouseDown={(e) => e.preventDefault()}
            >
        调整参数
                <span className="ml-2">&#9662;</span>
            </button>

            {isOpen && (
                <ul className="absolute top-full left-0 w-full bg-white border border-gray-300 mt-1 rounded shadow-lg z-10 max-h-80 overflow-auto p-2">
                    {options.map(opt => (
                        <li key={opt.label} className="mb-3 last:mb-0">
                            <div className="flex justify-between items-center mb-1">
                                <span>{opt.label}</span>
                                <span className="w-10 text-right">{values[opt.label]}</span>
                            </div>
                            <input
                                type="range"
                                min={opt.min ?? 0}
                                max={opt.max ?? 100}
                                value={values[opt.label]}
                                onChange={(e) => handleSliderChange(opt.label, Number(e.target.value))}
                                className="w-full"
                            />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
