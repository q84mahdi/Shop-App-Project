"use client";

import RHFTextField from "@/ui/RHFTextField";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import SvgLoaderComponent from "@/ui/SvgLoaderComponent";
import { SendOtpSchema } from "@/constants/validationSchemas";

interface SendOtpFormValues {
  phoneNumber: string;
}

interface SendOtpFormProps {
  onSendOtp: (phoneNumber: string) => Promise<void>;
  isSending: boolean;
}

function SendOtpForm({ onSendOtp, isSending }: SendOtpFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SendOtpFormValues>({
    resolver: yupResolver(SendOtpSchema),
    mode: "onTouched",
  });

  const onSubmit = (values: SendOtpFormValues) => {
    onSendOtp(values.phoneNumber);

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="formLayout mx-4 max-w-md"
    >
      <h1 className="text-lg font-bold text-black">ورود به حساب کاربری</h1>

      <p className="text-sm text-secondary-600">
        لطفا شماره موبایل خود را وارد کنید.
      </p>

      <RHFTextField
        label="شماره موبایل"
        name="phoneNumber"
        register={register}
        errors={errors}
        dir="ltr"
        type="number"
        isRequired
        className="mt-6"
      />

      <div className="mt-6 flex w-full items-center justify-center">
        {isSending ? (
          <SvgLoaderComponent />
        ) : (
          <button type="submit" className="btn btn--primary w-full">
            ارسال کد تایید
          </button>
        )}
      </div>
    </form>
  );
}
export default SendOtpForm;
