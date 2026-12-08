"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import {
  createProduct,
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/services/product.service";
import {
  type ProductActionState,
  type ProductFieldName,
  productSchema,
} from "@/lib/validations/product";

function extractFormStrings(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    price: String(formData.get("price") ?? ""),
    category: String(formData.get("category") ?? ""),
    stock: String(formData.get("stock") ?? ""),
    image: String(formData.get("image") ?? ""),
  };
}

function parseAndValidateProduct(formData: FormData) {
  const values = extractFormStrings(formData);

  const numericPrice =
    values.price.trim() === "" ? Number.NaN : Number(values.price);
  const numericStock =
    values.stock.trim() === "" ? Number.NaN : Number(values.stock);

  const parsed = productSchema.safeParse({
    name: values.name,
    description: values.description,
    price: numericPrice,
    category: values.category,
    stock: numericStock,
    image: values.image,
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ProductFieldName, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ProductFieldName | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return {
      ok: false as const,
      state: {
        success: false,
        message: "Please fix the validation errors below.",
        fieldErrors,
        values,
      } satisfies ProductActionState,
    };
  }

  return {
    ok: true as const,
    data: parsed.data,
    values,
  };
}

export async function createProductAction(
  formData: FormData
): Promise<ProductActionState> {
  const values = extractFormStrings(formData);

  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized action.",
      values,
    };
  }

  const validation = parseAndValidateProduct(formData);
  if (!validation.ok) {
    return validation.state;
  }

  let createdId: string | number;
  try {
    const created = await createProduct(validation.data);
    createdId = created.id;
  } catch {
    return {
      success: false,
      message: "Unable to create product. Please try again.",
      values: validation.values,
    };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${createdId}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductAction(
  id: string,
  formData: FormData
): Promise<ProductActionState> {
  const values = extractFormStrings(formData);

  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized action.",
      values,
    };
  }

  let existingProduct = null;
  try {
    existingProduct = await getProductById(id);
  } catch {
    return {
      success: false,
      message: "Unable to verify product right now. Please try again.",
      values,
    };
  }

  if (!existingProduct) {
    return {
      success: false,
      message: "Product not found.",
      values,
    };
  }

  const validation = parseAndValidateProduct(formData);
  if (!validation.ok) {
    return validation.state;
  }

  try {
    const updated = await updateProduct(id, validation.data);
    if (!updated) {
      return {
        success: false,
        message: "Product no longer exists.",
        values: validation.values,
      };
    }
  } catch {
    return {
      success: false,
      message: "Unable to update product. Please try again.",
      values: validation.values,
    };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}/edit`);
  redirect("/admin/products");
}

export async function deleteProductAction(
  id: string
): Promise<{ success: boolean; message: string }> {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized action.",
    };
  }

  try {
    const existing = await getProductById(id);
    if (!existing) {
      return {
        success: false,
        message: "Product does not exist or has already been deleted.",
      };
    }

    const deleted = await deleteProduct(id);
    if (!deleted) {
      return {
        success: false,
        message: "Product does not exist or has already been deleted.",
      };
    }
  } catch {
    return {
      success: false,
      message: "Unable to delete product. Please try again.",
    };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
