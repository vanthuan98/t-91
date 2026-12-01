import { render, screen } from "@testing-library/react";
import { getProductBySlug, type Product } from "../content";
import { ProductCareFaq } from "./product-care-faq";
import { ProductInfo } from "./product-info";
import { ProductProjects } from "./product-projects";
import { ProductSpecs } from "./product-specs";

function product(slug: string): Product {
  const found = getProductBySlug(slug);
  if (!found) throw new Error(`Missing fixture product: ${slug}`);
  return found;
}

function renderDetail(item: Product) {
  return render(
    <>
      <ProductInfo product={item} />
      <ProductSpecs product={item} />
      <ProductCareFaq product={item} />
      <ProductProjects product={item} />
    </>,
  );
}

describe("product detail sections", () => {
  it.each(["ao-thun", "ao-the-thao", "ao-polo"])("renders every section for %s", (slug) => {
    renderDetail(product(slug));

    for (const heading of [
      "Bảng giá tham khảo",
      "Thông số kỹ thuật",
      "Bảng thông số kích thước",
      "Hướng dẫn bảo quản",
      "Câu hỏi thường gặp",
      "Dự án đã giao",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("row")).toHaveLength(6);
  });

  it("hides sections without data but keeps the title and quote CTA", () => {
    renderDetail({ ...product("ao-polo"), detail: {} });

    expect(
      screen.getByRole("heading", { level: 1, name: "Áo polo đồng phục" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Nhận báo giá" })).toHaveAttribute("href", "/lien-he");
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });
});
