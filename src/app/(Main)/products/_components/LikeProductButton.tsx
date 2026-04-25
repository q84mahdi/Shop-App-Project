"use client";

import useLikeProduct from "../_hooks/useLikeProduct";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ButtonIcon from "@/ui/ButtonIcon";
import { AiFillLike, AiOutlineLike } from "react-icons/ai";
import { toPersianNumbers } from "@/utils/changeNumbers";
import { useGetUserInfo } from "@/hooks/useGetUsers";

interface LikeProductButtonProps {
  id: string;
  likesCount: number;
  isLiked?: boolean;
}

function LikeProductButton({
  id,
  likesCount,
  isLiked = false,
}: LikeProductButtonProps) {
  const [isLike, setIsLike] = useState(isLiked);
  const router = useRouter();

  const { isPending: isLiking, mutateAsync: likeProduct } = useLikeProduct();
  const { data } = useGetUserInfo();
  const { user } = data || {};

  useEffect(() => {
    if (user && user.likedProducts) {
      const isLiked = user.likedProducts.includes(id);
      setIsLike(isLiked);
    }
  }, [user, id]);

  const handleLikeClick = async () => {
    if (!user || (user && !user.isActive))
      return toast.error("لطفا وارد حساب کاربری خود شوید.");

    try {
      const { message } = await likeProduct(id);
      toast.success(message);
      setIsLike(!isLike);
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "خطا در لایک کردن محصول";
      toast.error(message);
    }
  };

  return (
    <ButtonIcon onClick={handleLikeClick} varient="primary" disabled={isLiking}>
      {isLike ? <AiFillLike /> : <AiOutlineLike />}
      <span>{toPersianNumbers(likesCount)}</span>
    </ButtonIcon>
  );
}
export default LikeProductButton;
