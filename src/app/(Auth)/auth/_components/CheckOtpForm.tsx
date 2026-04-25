"use client";

import { EmptyResponse } from "@/types/globalTypes";
import SvgLoaderComponent from "@/ui/SvgLoaderComponent";
import { toPersianNumbers } from "@/utils/changeNumbers";
import { FormEventHandler, useEffect, useState } from "react";
import OTPInput from "react-otp-input";

const RESEND_TIME = 90;

interface CheckOtpFormProps {
  onCheckOtp: (otp: string) => Promise<void>;
  onResendOtp: () => Promise<void>;
  onBack: () => void;
  isChecking: boolean;
  otpResponse: EmptyResponse | undefined;
}

function CheckOtpForm({
  onCheckOtp,
  onResendOtp,
  onBack,
  isChecking,
  otpResponse,
}: CheckOtpFormProps) {
  const [otp, setOtp] = useState("");
  const [time, setTime] = useState(RESEND_TIME);

  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    onCheckOtp(otp);
  };

  const resendOtpHandler = () => {
    setTime(RESEND_TIME);
    onResendOtp();
  };

  useEffect(() => {
    const timer = time > 0 && setInterval(() => setTime((t) => t - 1), 1000);

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [time]);

  return (
    <form onSubmit={onSubmit} className="formLayout mx-4 max-w-md gap-4">
      <h1 className="text-lg font-bold text-black">تایید شماره موبایل</h1>

      {otpResponse ? (
        <p className="text-sm text-secondary-600">{otpResponse.message}</p>
      ) : (
        <p className="text-sm text-secondary-600">
          کد تایید ارسال شده را وارد کنید
        </p>
      )}

      <OTPInput
        value={otp}
        onChange={setOtp}
        numInputs={6}
        renderSeparator={<span className="text-secondary-500">-</span>}
        renderInput={(props) => (
          <input
            {...props}
            style={{}}
            className="w-8 rounded-lg border border-secondary-400 bg-white py-1 text-center leading-none text-secondary-900 transition hover:border-primary-700 focus:border-2 focus:border-primary-700 focus:outline-none md:w-10 md:py-2"
          />
        )}
        containerStyle={{
          width: "100%",
          display: "flex",
          flexDirection: "row-reverse",
          justifyContent: "center",
          gap: "6px",
          paddingTop: "6px",
        }}
      />

      <div className="mt-6 flex w-full flex-col items-center justify-center gap-3">
        {isChecking ? (
          <SvgLoaderComponent />
        ) : (
          <button type="submit" className="btn btn--primary w-full">
            تایید
          </button>
        )}

        <div className="flex w-full items-center justify-between">
          {time > 0 ? (
            <p className="text-sm text-secondary-500">
              {<strong>{toPersianNumbers(time)}</strong>} ثانیه تا ارسال مجدد کد
              تایید
            </p>
          ) : (
            <button
              className="p-1 text-sm text-primary-800"
              onClick={resendOtpHandler}
            >
              ارسال مجدد کد تایید
            </button>
          )}

          <button className="p-1 text-sm text-primary-800" onClick={onBack}>
            ویرایش شماره
          </button>
        </div>
      </div>
    </form>
  );
}
export default CheckOtpForm;
