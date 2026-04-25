/* ---------- Product ---------- */

export interface Product {
  _id: string;
  title: string;
  description: string;
  slug: string;
  category: {
    _id: string;
    title: string;
    englishTitle: string;
  };
  imageLink: string;
  price: number;
  offPrice: number;
  discount: number;
  brand: string;
  tags: string[];
  rating: number;
  numReviews: number;
  countInStock: number;
  likes: string[];
  createdAt: string;
  updatedAt: string;
  quantity: number;
  likesCount: number;
  isLiked: boolean;
  imageLinkUrl: string;
}

export interface EditProductRequest {
  id: string;
  product: FormData;
}
