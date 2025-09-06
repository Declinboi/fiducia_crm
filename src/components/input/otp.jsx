import { useCallback, useEffect, useRef, useState } from "react";

const OtpInput = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    otpLength = 6,
    error = "",
    className = "",
    inputClassName = "",
    labelClassName = "",
    requiredIcon = true,
}) => {
    const [touched, setTouched] = useState(false);
    const [otpValues, setOtpValues] = useState(() => {
        const initialValues = Array(otpLength).fill("");
        if (value) {
            for (let i = 0; i < value.length && i < otpLength; i++) {
                initialValues[i] = value[i];
            }
        }
        return initialValues;
    });
    const inputsRef = useRef([]);

    const handleChange = useCallback(
        (index, value) => {
            // Only allow numbers and ensure it's a single digit
            if (/^\d?$/.test(value)) {
                setOtpValues(prevValues => {
                    const newValues = [...prevValues];
                    newValues[index] = value;
                    return newValues;
                });

                // Auto-focus next input if a digit is entered
                if (value && index < otpLength) {
                    inputsRef.current[index + 1]?.focus();
                }
            }
        },
        [otpLength]
    );

    const handleKeyPress = useCallback(
        (
            index,
            key
        ) => {
            if (key === "Backspace" && !otpValues[index] && index > 0) {
                // Auto-focus previous input when pressing backspace on empty input
                inputsRef.current[index - 1]?.focus();
            }
        },
        [otpValues]
    );

    // Add useEffect to propagate changes
    useEffect(() => {
        onChange(otpValues.join(""));
    }, [otpValues, onChange]); // Runs when otpValues changes

    return (
        <div className={`flex flex-col justify-center items-start gap-3 w-full transition-all ${className}`}>
            {label && (
                <label htmlFor={name} className={`${labelClassName}`}>
                    {label}{" "}{requiredIcon && <span className="text-red-text">*</span>}
                </label>
            )}
            <div className="flex items-center gap-5 justify-between">
                {otpValues.map((value, index) =>
                    <input
                        key={index}
                        ref={el => {
                            inputsRef.current[index] = el;
                        }}
                        type="text"
                        name={name}
                        id={name + index}
                        maxLength={1}
                        inputMode="numeric"
                        value={value}
                        onChange={(e) => {
                            handleChange(index, e.target.value);
                            setTouched(true);
                        }}
                        placeholder={placeholder}
                        onBlur={() => setTouched(true)}
                        onKeyDown={e => handleKeyPress(index, e.key)}
                        className={`${inputClassName} ${error ? 'border border-red-text' : 'border border-gray-five'}`}
                        required={required}
                    />
                )}
            </div>
            {touched && error && <span className="text-red-500 text-[.7rem] font-jakarta">{error}</span>}
        </div>
    );
};

export default OtpInput;
