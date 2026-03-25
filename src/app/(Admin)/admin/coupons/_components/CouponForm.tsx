"use client";

import RHFTextField from "@/ui/RHFTextField";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import SvgLoaderComponent from "@/ui/SvgLoaderComponent";
import toast from "react-hot-toast";
import RHFSelect from "@/ui/RHFSelect";
import RHFDatePicker from "@/ui/RHFDatePicker";
import useAddCoupon from "../_hooks/useAddCoupon";
import { useRouter } from "next/navigation";
import useEditCoupon from "../_hooks/useEditCoupon";
import { CouponSchema } from "@/constants/validationSchemas";
import { useGetProducts } from "@/hooks/useGetProducts";
import { Coupon, CouponType } from "@/types/couponTypes";
import { Product } from "@/types/productTypes";

type CouponFormProps =
  | {
      initialData?: undefined;
      isUpdating?: false;
    }
  | {
      initialData: Coupon;
      isUpdating: true;
    };

interface CouponFormValues {
  code: string;
  amount: string;
  usageLimit: string;
  type: {
    value: string;
    label: string;
  };
  productIds: {
    value: string;
    label: string;
  }[];
  expireDate: Date;
}

function CouponForm({ initialData, isUpdating }: CouponFormProps) {
  const router = useRouter();
  const { isLoading, data: products } = useGetProducts("limit=50");
  const { isPending: isAdding, mutate: addCoupon } = useAddCoupon();
  const { isPending: isEditing, mutate: editCoupon } = useEditCoupon();

  const initialValues = isUpdating
    ? {
        code: initialData.code,
        amount: initialData.amount.toString(),
        usageLimit: initialData.usageLimit.toString(),
        type: {
          value: initialData.type,
          label: initialData.type === "percent" ? "درصدی" : "قیمت‌ ثابت",
        },
        productIds: initialData.productIds.map(
          (
            product: Pick<Product, "_id" | "title" | "slug" | "imageLinkUrl">,
          ) => {
            return { value: product._id, label: product.title };
          },
        ),
        expireDate: new Date(initialData.expireDate),
      }
    : undefined;

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: initialValues,
    resolver: yupResolver(CouponSchema),
    mode: "onTouched",
  });

  const onSubmit = (values: CouponFormValues) => {
    if (isUpdating) {
      if (!isDirty) return toast.error("لطفا حداقل یک فیلد را تغییر دهید.");

      //  Handle edit coupon
      editCoupon(
        {
          id: initialData._id,
          data: {
            ...values,
            expireDate: values.expireDate.toString(),
            type: values.type.value as CouponType,
            productIds: values.productIds.map((item) => item.value),
          },
        },
        {
          onSuccess: () => {
            reset();
            router.push("/admin/coupons");
          },
        },
      );
    } else {
      //  Handle add coupon
      addCoupon(
        {
          ...values,
          expireDate: values.expireDate.toString(),
          type: values.type.value as CouponType,
          productIds: values.productIds.map((item) => item.value),
        },
        {
          onSuccess: () => {
            reset();
            router.push("/admin/coupons");
          },
        },
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="formLayout grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <RHFTextField
        label="کد تخفیف"
        register={register}
        errors={errors}
        name="code"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="مقدار"
        register={register}
        errors={errors}
        name="amount"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="ظرفیت"
        register={register}
        errors={errors}
        name="usageLimit"
        dir="ltr"
        isRequired
      />

      <RHFSelect
        label="نوع تخفیف"
        control={control}
        name="type"
        placeholder="یک گزینه را انتخاب کنید."
        options={[
          { value: "percent", label: "درصدی" },
          { value: "fixedProduct", label: "قیمت‌ ثابت" },
        ]}
        isRequired
      />

      <RHFSelect
        label="محصولات"
        control={control}
        name="productIds"
        placeholder="محصولات را انتخاب کنید."
        options={
          !isLoading && products
            ? products.data.map((product) => {
                return { value: product._id, label: product.title };
              })
            : []
        }
        isRequired
        isMulti
      />

      <RHFDatePicker
        label="تاریخ انقضا"
        control={control}
        name="expireDate"
        placeholder="تاریخ انقضا را انتخاب کنید."
        isRequired
      />

      <button
        type="submit"
        disabled={isAdding || isEditing}
        className={`btn ${isAdding || isEditing ? "btn--outline" : "btn--primary"} mt-2 self-center justify-self-start px-6 sm:col-span-2 sm:px-8 lg:px-14 xl:col-span-3`}
      >
        {isAdding || isEditing ? <SvgLoaderComponent /> : "ثبت کد تخفیف"}
      </button>
    </form>
  );
}
export default CouponForm;
