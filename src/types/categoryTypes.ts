/* ---------- Category ---------- */

export interface Category {
  _id: string;
  title: string;
  englishTitle: string;
  description: string;
  type: "product";
  parentId: null | string;
  createdAt: string;
  updatedAt: string;
}

export interface AddCategoryRequest {
  title: string;
  englishTitle: string;
  description: string;
  type: string;
}

export interface EditCategoryRequest {
  data: AddCategoryRequest;
  id: string;
}
