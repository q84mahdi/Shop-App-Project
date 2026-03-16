"use client";

import useCreateQueryString from "@/hooks/useCreateQueryString";
import { Category } from "@/types/categoryTypes";
import { CustomCheckbox } from "@/ui/CustomCheckbox";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { ChangeEventHandler, useEffect, useState } from "react";

interface ProductsFilterProps {
  categories: Category[];
}

function ProductsFilter({ categories }: ProductsFilterProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const createQueryString = useCreateQueryString();

  const [selectedCategories, setSelectedCategories] = useState(
    searchParams.get("category")?.split(",") || [],
  );

  const checkboxHandler: ChangeEventHandler<HTMLInputElement> = (e) => {
    const categoryValue = e.target.value;

    if (selectedCategories.includes(categoryValue)) {
      const categories = selectedCategories.filter((c) => c !== categoryValue);
      setSelectedCategories(categories);
      router.push(
        `${pathname}?${createQueryString("category", categories.toString())}`,
      );
    } else {
      const categories = [...selectedCategories, categoryValue];
      setSelectedCategories(categories);
      router.push(
        `${pathname}?${createQueryString("category", categories.toString())}`,
      );
    }
  };

  useEffect(() => {
    const categoriesFromUrl = searchParams.get("category")?.split(",") || [];
    setSelectedCategories(categoriesFromUrl);
  }, [pathname, searchParams]);

  if (!categories || categories.length <= 0)
    return <span>دسته بندی ای یافت نشد.</span>;

  return (
    <div className="flex flex-col gap-3">
      {categories.map((category) => (
        <CustomCheckbox
          key={category._id}
          id={category.englishTitle}
          name="categories"
          value={category.englishTitle}
          label={category.title}
          checked={selectedCategories.includes(category.englishTitle)}
          onChange={checkboxHandler}
        />
      ))}
    </div>
  );
}
export default ProductsFilter;
