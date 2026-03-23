"use client";

import RHFTextField from "@/ui/RHFTextField";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import SvgLoaderComponent from "@/ui/SvgLoaderComponent";
import RHFSelect from "@/ui/RHFSelect";
import RHFTagInput from "@/ui/RHFTagInput";
import RHFTextarea from "@/ui/RHFTextarea";
import useAddProduct from "../_hooks/useAddProduct";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import useEditProduct from "../_hooks/useEditProduct";
import { ProductSchema } from "@/constants/validationSchemas";
import { useGetCategories } from "@/hooks/useGetCategories";
import ButtonIcon from "@/ui/ButtonIcon";
import { useEffect, useState } from "react";
import { imageUrlToFile } from "@/utils/fileFormatter";
import Image from "next/image";
import { IoTrashOutline } from "react-icons/io5";
import FileInput from "@/ui/FileInput";
import { Product } from "@/types/productTypes";
import { string } from "yup";

interface ProductFormValues {
  title: string;
  brand: string;
  category: {
    value: string;
    label: string;
  };
  price: string;
  discount: string;
  offPrice: string;
  slug: string;
  countInStock: string;
  imageLink: File;
  tags: string[];
  description: string;
}

type ProductFormProps =
  | {
      initialData?: undefined;
      isUpdating?: false;
    }
  | {
      initialData: Product;
      isUpdating: true;
    };

function ProductForm({ initialData, isUpdating }: ProductFormProps) {
  const router = useRouter();
  const [imageLinkUrl, setImageLinkUrl] = useState(
    initialData?.imageLinkUrl || null,
  );

  const { isPending: isLoading, data: categories } = useGetCategories();
  const { isPending: isAdding, mutate: addProduct } = useAddProduct();
  const { isPending: isEditing, mutate: editProduct } = useEditProduct(
    initialData?._id ?? "",
  );

  const initialValues = isUpdating
    ? {
        title: initialData.title,
        brand: initialData.brand,
        category: {
          value: initialData.category._id,
          label: initialData.category.title,
        },
        price: initialData.price.toString(),
        discount: initialData.discount.toString(),
        offPrice: initialData.offPrice.toString(),
        slug: initialData.slug,
        countInStock: initialData.countInStock.toString(),
        tags: initialData.tags,
        description: initialData.description,
      }
    : undefined;

  const {
    register,
    handleSubmit,
    reset,
    resetField,
    control,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProductFormValues>({
    defaultValues: initialValues,
    resolver: yupResolver(ProductSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    async function changeImage() {
      if (isUpdating) {
        const file = await imageUrlToFile(initialData.imageLinkUrl);
        setValue("imageLink", file);
      }
    }
    changeImage();
  }, [initialData, isUpdating, setValue]);

  const onSubmit = (values: ProductFormValues) => {
    const formData = new FormData();

    formData.append("title", values.title);
    formData.append("brand", values.brand);
    formData.append("category", values.category.value);
    formData.append("price", values.price);
    formData.append("discount", values.discount);
    formData.append("offPrice", values.offPrice);
    formData.append("slug", values.slug);
    formData.append("countInStock", values.countInStock);
    formData.append("imageLink", values.imageLink);
    formData.append("description", values.description);

    const tagsArray = Array.isArray(values.tags) ? values.tags : [values.tags];

    tagsArray.forEach((tag) => {
      formData.append("tags", tag);
    });

    if (isUpdating) {
      if (!isDirty) return toast.error("لطفا حداقل یک فیلد را تغییر دهید.");

      editProduct(
        {
          product: formData,
          id: initialData._id,
        },
        {
          onSuccess: () => {
            reset();
            setImageLinkUrl(null);
            router.push("/admin/products");
          },
        },
      );
    } else {
      addProduct(formData, {
        onSuccess: () => {
          reset();
          setImageLinkUrl(null);
          router.push("/admin/products");
        },
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="formLayout grid w-full grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <RHFTextField
        label="عنوان"
        register={register}
        errors={errors}
        name="title"
        isRequired
      />

      <RHFTextField
        label="برند"
        register={register}
        errors={errors}
        name="brand"
        isRequired
      />

      <RHFSelect
        label="دسته‌بندی"
        control={control}
        name="category"
        placeholder="یکی از دسته‌بندی ها را انتخاب کنید."
        options={
          !isLoading && categories?.data
            ? categories.data.map((category) => {
                return { value: category._id, label: category.title };
              })
            : []
        }
        isRequired
      />

      <RHFTextField
        label="قیمت"
        register={register}
        errors={errors}
        name="price"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="تخفیف(درصد)"
        register={register}
        errors={errors}
        name="discount"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="قیمت نهایی"
        register={register}
        errors={errors}
        name="offPrice"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="اسلاگ"
        register={register}
        errors={errors}
        name="slug"
        dir="ltr"
        isRequired
      />

      <RHFTextField
        label="موجودی"
        register={register}
        errors={errors}
        name="countInStock"
        dir="ltr"
        isRequired
      />

      <RHFTagInput label="تگ‌ها" control={control} name="tags" isRequired />

      <RHFTextarea
        label="توضیحات"
        register={register}
        errors={errors}
        name="description"
        rows={5}
        className="col-span-1 xl:col-span-2"
        isRequired
      />

      <div className="flex flex-col gap-2">
        <div className="">
          <span className="text-secondary-700">عکس محصول</span>
          <span className="text-error">*</span>
        </div>

        <Controller
          name="imageLink"
          control={control}
          rules={{ required: "عکس محصول الزامی است." }}
          render={({ field: { value, onChange, ...rest } }) => (
            <FileInput
              label="انتخاب عکس محصول"
              errors={errors}
              onChange={(event) => {
                const file = event.target.files ? event.target.files[0] : null;
                onChange(file);
                setImageLinkUrl(file ? URL.createObjectURL(file) : null);
                event.target.value = "";
              }}
              {...rest}
            />
          )}
        />

        {imageLinkUrl && (
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Image
              fill
              alt="product-image"
              src={imageLinkUrl}
              className="object-cover object-center"
            />

            <ButtonIcon
              varient="danger"
              className="absolute bottom-2 left-2"
              onClick={() => {
                setImageLinkUrl(null);
                resetField("imageLink");
              }}
            >
              <IoTrashOutline />
            </ButtonIcon>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isAdding || isEditing}
        className={`btn ${isAdding || isEditing ? "btn--outline" : "btn--primary"} mt-2 self-center justify-self-start px-6 sm:col-span-2 sm:px-8 lg:px-14 xl:col-span-3`}
      >
        {isAdding || isEditing ? <SvgLoaderComponent /> : "ثبت محصول"}
      </button>
    </form>
  );
}
export default ProductForm;
