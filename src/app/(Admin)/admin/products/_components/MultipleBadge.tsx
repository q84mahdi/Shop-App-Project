import { useGetUser } from "@/hooks/useGetUsers";
import Link from "next/link";

interface MultipleBadgeProps {
  userId: string;
}

const MultipleBadge = ({ userId }: MultipleBadgeProps) => {
  const { isLoading, data } = useGetUser(userId);
  const { user } = data || {};

  if (isLoading || !user) return null;

  return (
    <Link href={`/admin/users/${user._id}`}>
      <span className="badge badge--primary text-base">
        {user?.name ?? "نامشخص"}
      </span>
    </Link>
  );
};

export default MultipleBadge;
