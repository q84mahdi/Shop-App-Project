"use client";

import { useState } from "react";
import SendOtpForm from "./_components/SendOtpForm";
import CheckOtpForm from "./_components/CheckOtpForm";
import useGetOtp from "./_hooks/useGetOtp";
import toast from "react-hot-toast";
import useCheckOtp from "./_hooks/useCheckOtp";
import { useRouter } from "next/navigation";

type StepType = 1 | 2;

function AuthPage() {
  const [step, setStep] = useState<StepType>(1);
  const [phoneNumber, setPhoneNumber] = useState("");

  const {
    isPending: isGetting,
    data: otpResponse,
    mutateAsync: getOtp,
  } = useGetOtp();
  const { isPending: isChecking, mutateAsync: checkOtp } = useCheckOtp();

  const router = useRouter();

  const onSendOtp = async (phoneNumber: string) => {
    try {
      const { message } = await getOtp({ phoneNumber });
      toast.success(message);
      setPhoneNumber(phoneNumber);
      setStep(2);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در ارسال کد تایید";
      toast.error(message);
    }
  };

  const onCheckOtp = async (otp: string) => {
    try {
      const { message, user } = await checkOtp({ phoneNumber, otp });
      toast.success(message);

      if (!user.isActive) {
        return router.replace("/complete-profile");
      } else {
        return router.replace("/profile");
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در تایید کد تایید";
      toast.error(message);
    }
  };

  const onResendOtp = async () => {
    try {
      const { message } = await getOtp({ phoneNumber });
      toast.success(message);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در ارسال کد تایید";
      toast.error(message);
    }
  };

  const renderPage = () => {
    switch (step) {
      case 1:
        return <SendOtpForm onSendOtp={onSendOtp} isSending={isGetting} />;

      case 2:
        return (
          <CheckOtpForm
            onCheckOtp={onCheckOtp}
            onResendOtp={onResendOtp}
            onBack={() => setStep(1)}
            isChecking={isChecking}
            otpResponse={otpResponse}
          />
        );

      default:
        return null;
    }
  };

  return <>{renderPage()}</>;
}
export default AuthPage;
