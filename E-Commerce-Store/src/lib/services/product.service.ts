import mongoose from "mongoose";
import {
  createProductOnApi,
  deleteProductOnApi,
  fetchProductById,
  fetchProducts,
  type FetchProductsParams,
  type ProductMutationInput,
  updateProductOnApi,
} from "@/lib/api";
import { connectToDatabase } from "@/lib/mongodb";
import type { ProductPatchValues } from "@/lib/validations/product";
import ProductModel from "@/models/Product";
import type { Product, ProductsApiResponse } from "@/types/product";

function hasMongoUri(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

interface RawMongoProduct {
  _id: unknown;
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category?: string;
  subcategory?: string;
  brand?: string;
  image?: string;
  rating?: number;
  reviewCount?: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Converts a MongoDB/Mongoose document into a plain JSON-serializable Product.
 */
export function serializeProduct(doc: RawMongoProduct): Product {
  return {
    id: String(doc._id),
    name: doc.name,
    description: doc.description ?? "",
    price: Number(doc.price),
    stock: Number(doc.stock ?? 0),
    category: doc.category ?? "General",
    subcategory: doc.subcategory ?? "general",
    brand: doc.brand ?? "Store Brand",
    image: doc.image ?? "/images/logo.png",
    rating: Number(doc.rating ?? 5.0),
    reviewCount: Number(doc.reviewCount ?? 0),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

export async function getProducts(
  params: FetchProductsParams = {}
): Promise<ProductsApiResponse> {
  if (!hasMongoUri()) {
    return fetchProducts(params);
  }

  await connectToDatabase();

  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, params.limit ?? 12));

  const filter: Record<string, unknown> = {};
  if (params.category?.trim()) {
    filter.category = new RegExp(`^${escapeRegex(params.category.trim())}$`, "i");
  }
  if (params.subCategory?.trim()) {
    filter.subcategory = new RegExp(
      `^${escapeRegex(params.subCategory.trim())}$`,
      "i"
    );
  }

  const totalProducts = await ProductModel.countDocuments(filter);
  const totalPages =
    totalProducts === 0 ? 0 : Math.ceil(totalProducts / pageSize);
  const currentPage =
    totalPages > 0 && page > totalPages ? totalPages : page;

  const docs = await ProductModel.find(filter)
    .sort({ createdAt: -1 })
    .skip((currentPage - 1) * pageSize)
    .limit(pageSize)
    .lean<RawMongoProduct[]>();

  return {
    success: true,
    data: docs.map(serializeProduct),
    pagination: {
      currentPage,
      pageSize,
      totalProducts,
      totalPages,
      hasNextPage: totalPages > 0 && currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export async function getProductById(
  id: string,
  _options?: { noStore?: boolean }
): Promise<Product | null> {
  if (!hasMongoUri()) {
    return fetchProductById(id, _options);
  }

  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const doc = await ProductModel.findById(id).lean<RawMongoProduct | null>();
  return doc ? serializeProduct(doc) : null;
}

export async function createProduct(
  data: ProductMutationInput
): Promise<Product> {
  if (!hasMongoUri()) {
    return createProductOnApi(data);
  }

  await connectToDatabase();

  const created = await ProductModel.create({
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    stock: data.stock,
    image: data.image,
  });

  return serializeProduct(created.toObject() as unknown as RawMongoProduct);
}

export async function updateProduct(
  id: string,
  data: ProductMutationInput
): Promise<Product | null> {
  if (!hasMongoUri()) {
    return updateProductOnApi(id, data);
  }

  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updated = await ProductModel.findByIdAndUpdate(
    id,
    {
      name: data.name,
      description: data.description,
      price: data.price,
      category: data.category,
      stock: data.stock,
      image: data.image,
    },
    { new: true, runValidators: true }
  ).lean<RawMongoProduct | null>();

  return updated ? serializeProduct(updated) : null;
}

export async function patchProduct(
  id: string,
  partialData: ProductPatchValues
): Promise<Product | null> {
  if (!hasMongoUri()) {
    const existing = await fetchProductById(id, { noStore: true });
    if (!existing) {
      return null;
    }
    return updateProductOnApi(id, {
      name: partialData.name ?? existing.name,
      description: partialData.description ?? existing.description,
      price:
        partialData.price ??
        (typeof existing.price === "number" ? existing.price : 0),
      category: partialData.category ?? existing.category,
      stock: partialData.stock ?? existing.stock,
      image: partialData.image ?? existing.image ?? "/images/logo.png",
    });
  }

  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updateFields: Record<string, unknown> = {};
  if (partialData.name !== undefined) updateFields.name = partialData.name;
  if (partialData.description !== undefined)
    updateFields.description = partialData.description;
  if (partialData.price !== undefined) updateFields.price = partialData.price;
  if (partialData.category !== undefined)
    updateFields.category = partialData.category;
  if (partialData.stock !== undefined) updateFields.stock = partialData.stock;
  if (partialData.image !== undefined) updateFields.image = partialData.image;

  const updated = await ProductModel.findByIdAndUpdate(
    id,
    { $set: updateFields },
    { new: true, runValidators: true }
  ).lean<RawMongoProduct | null>();

  return updated ? serializeProduct(updated) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (!hasMongoUri()) {
    return deleteProductOnApi(id);
  }

  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return false;
  }

  const deleted = await ProductModel.findByIdAndDelete(id).lean();
  return Boolean(deleted);
}
