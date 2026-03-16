"use client";

import useAddToCart from "@/hooks/useAddToCart";
import useRemoveFromCart from "@/hooks/useRemoveFromCart";
import { toPersianNumbers } from "@/utils/changeNumbers";
import toast from "react-hot-toast";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";

interface CartActionsProps {
  id: string;
  quantity: number;
}

function CartActions({ id, quantity }: CartActionsProps) {
  const { isPending: isAdding, mutateAsync: addToCart } = useAddToCart();
  const { isPending: isRemoving, mutateAsync: removeFromCart } =
    useRemoveFromCart();

  const handleAddToCart = async (id: string) => {
    try {
      const { message } = await addToCart(id);
      toast.success(message);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در افزودن به سبد خرید";
      toast.error(message);
    }
  };
  const handleRemoveFromCart = async (id: string) => {
    try {
      const { message } = await removeFromCart(id);
      toast.success(message);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در حذف از سبد خرید";
      toast.error(message);
    }
  };

  return (
    <div className="flex items-stretch gap-2 rounded-lg border border-secondary-300 p-2">
      <button
        onClick={() => handleAddToCart(id)}
        disabled={isAdding}
        className="hover:text-success"
      >
        <CiCirclePlus className="h-6 w-6" />
      </button>

      <span className="border-b border-b-secondary-900 px-2 font-bold">
        {toPersianNumbers(quantity)}
      </span>

      <button
        onClick={() => handleRemoveFromCart(id)}
        disabled={isRemoving}
        className="hover:text-error"
      >
        <CiCircleMinus className="h-6 w-6" />
      </button>
    </div>
  );
}
export default CartActions;
