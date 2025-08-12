import { useState, useRef } from "react";
import { SaffronButton } from "../common/Button";

interface OtpVerificationProps {
    onCancel: () => void;
    onVerify: (otp: string) => void;
    timer: number;
    onResend: () => void;
    incorrectOtp: boolean;
}

export const OtpVerification = ({ onCancel, onVerify, timer, onResend, incorrectOtp, }: OtpVerificationProps) => {
    const [otpValues, setOtpValues] = useState<string[]>(Array(6).fill(""));
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
        const val = e.target.value;
        if (/^\d?$/.test(val)) {
            const newOtp = [...otpValues];
            newOtp[idx] = val;
            setOtpValues(newOtp);
            if (val && idx < 5) {
                inputsRef.current[idx + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
        if (e.key === "Backspace" && !otpValues[idx] && idx > 0) {
            inputsRef.current[idx - 1]?.focus();
        }
    };


    return (
        <div className="max-w-md w-full p-6 bg-white rounded-lg shadow-md  text-primary">
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-normal text-lg text-black">OTP Verification</h2>

            </div>

            <p className="text-primary font-semibold mb-4 text-4">
                Please verify your One time password
            </p>

            <label htmlFor="otp" className="block font-medium mb-2 text-secondary">
                Enter OTP
            </label>

            <div className="flex space-x-2 mb-2">
                {otpValues.map((val, idx) => (
                    <input
                        key={idx}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={val}
                        ref={(el) => (inputsRef.current[idx] = el)}
                        onChange={(e) => handleChange(e, idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className={`w-10 h-10 text-center border rounded-md font-bold text-lg
              ${incorrectOtp
                                ? "border-red-500 text-red-600 bg-red-50"
                                : "border-gray-300 focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            }
            `}
                        autoComplete="one-time-code"
                    />
                ))}
            </div>

            {incorrectOtp && (
                <p className="text-red-500 text-sm mb-2">Incorrect OTP</p>
            )}

            <div className="flex justify-between items-center text-sm mb-6">
                <span className="text-secondary">
                    Remaining Time{" "}
                    <span className="font-semibold text-primary">
                        00:{timer < 10 ? "0" + timer : timer}s
                    </span>
                </span>
                <button className="text-orange-500 font-semibold hover:underline" onClick={onResend} disabled={timer > 0} >
                    Didn&apos;t get the Code? Resend
                </button>
            </div>

            <div className="flex space-x-4">
                <SaffronButton onClick={onCancel} className="flex-1 bg-white  border border-primary text-primary">
                    Cancel
                </SaffronButton>
                <SaffronButton
                    onClick={() => onVerify(otpValues.join(""))}
                    disabled={otpValues.some((v) => v === "")}
                    className={`flex-1 py-2 rounded-md bg-white
            ${otpValues.some((v) => v === "")
                            ? "bg-orange-300 cursor-not-allowed"
                            : "bg-orange-500 hover:bg-orange-600"
                        }
          `}
                >
                    Log in
                </SaffronButton>
            </div>
        </div>
    );
};
