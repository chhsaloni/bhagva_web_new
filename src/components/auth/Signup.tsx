import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { OtpVerification } from "./OtpVerification";
import { SaffronButton } from "../common/Button";

interface SignupProps {
  open: boolean;
  onClose: () => void;
}

export const Signup: React.FC<SignupProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("91");
  const [timer, setTimer] = useState(0);
  const [incorrectOtp, setIncorrectOtp] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (step === "phone" && modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, step, onClose]);

  if (!open) return null;

  const handlePhoneChange = (value: string) => setPhone(value);

  const isValidIndianNumber = (fullNumber: string) => {
    const digitsOnly = fullNumber.replace(/\D/g, "");
    return digitsOnly.startsWith("91") && digitsOnly.length === 12;
  };

  const startTimer = () => {
    setTimer(30);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleGetOtp = () => {
    if (!isValidIndianNumber(phone))
      return alert("Please enter a valid 10-digit Indian phone number");

    console.log("OTP sent to +" + phone);
    setStep("otp");
    setIncorrectOtp(false);
    startTimer();
  };

  const handleVerifyOtp = (otp: string) => {
    if (otp === "123456") {
      console.log("OTP Verified for +" + phone);
      onClose();
      navigate("/");
    } else {
      setIncorrectOtp(true);
    }
  };

  const handleResendOtp = () => {
    console.log("Resending OTP to +" + phone);
    setIncorrectOtp(false);
    startTimer();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div ref={modalRef} className="bg-white rounded-2xl shadow-lg w-full max-w-md relative p-6">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-500 hover:text-gray-700 text-2xl" >
          &times;
        </button>

        {step === "phone" && (
          <>
            <h2 className="text-gray-800 font-medium mb-1">Log in or Sign up</h2>
            <div className="h-[2px] bg-orange-500 mb-4 w-20"></div>

            <h3 className="text-orange-600 text-lg font-bold mb-1">
              Welcome to Bhagva
            </h3>
            <p className="mb-5 text-gray-600">
              Login securely with your mobile number
            </p>

            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Phone Number
            </label>
            <PhoneInput
              country={"in"}
              value={phone}
              onChange={handlePhoneChange}
              disableDropdown={true}
              countryCodeEditable={false}
              inputStyle={{
                width: "100%",
                height: "48px",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
              buttonStyle={{ borderRadius: "8px 0 0 8px", border: "1px solid #ddd", }}
            />

            <SaffronButton onClick={handleGetOtp} className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl shadow-md"  >
              Get OTP
            </SaffronButton>
          </>
        )}

        {step === "otp" && (
          <OtpVerification
            onCancel={() => setStep("phone")}
            onVerify={handleVerifyOtp}
            timer={timer}
            onResend={handleResendOtp}
            incorrectOtp={incorrectOtp}
          />
        )}
      </div>
    </div>
  );
};
