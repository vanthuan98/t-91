"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const QUOTE_PRODUCTS = [
  { value: "ao-thun", label: "Áo thun đồng phục công ty" },
  { value: "ao-polo", label: "Áo polo đồng phục" },
  { value: "ao-the-thao", label: "Áo thể thao thi đấu" },
] as const;

const quoteSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên"),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?84|0)(?:\d[\s.-]?){8,10}$/, "Số điện thoại chưa hợp lệ"),
  product: z.string().trim().optional(),
  quantity: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập số lượng dự kiến")
    .regex(/^\d+$/, "Số lượng phải là số nguyên dương")
    .refine((value) => Number(value) >= 1, "Số lượng tối thiểu là 1"),
  note: z.string().trim().max(1000, "Ghi chú tối đa 1000 ký tự").optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const FIELD_CLASS =
  "w-full border border-outline-variant bg-surface-container-low px-4 py-2 text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant/60 focus:border-primary";

const LABEL_CLASS = "text-label-sm font-semibold tracking-[0.08em] text-on-surface uppercase";

const ERROR_CLASS = "text-body-sm text-error";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", phone: "", product: "", quantity: "", note: "" },
  });

  const onSubmit = () => {
    // No quote service yet: acknowledge the request locally until the endpoint exists.
    setSubmitted(true);
    reset();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-8 border border-outline-variant bg-surface-container-lowest p-8 lg:p-12"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="q-name" className={LABEL_CLASS}>
            Họ tên *
          </label>
          <input
            id="q-name"
            type="text"
            autoComplete="name"
            placeholder="Nguyễn Văn A"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "q-name-error" : undefined}
            className={FIELD_CLASS}
            {...register("name")}
          />
          {errors.name?.message && (
            <p id="q-name-error" className={ERROR_CLASS}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="q-phone" className={LABEL_CLASS}>
            Số điện thoại *
          </label>
          <input
            id="q-phone"
            type="tel"
            autoComplete="tel"
            placeholder="0901 234 567"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "q-phone-error" : undefined}
            className={FIELD_CLASS}
            {...register("phone")}
          />
          {errors.phone?.message && (
            <p id="q-phone-error" className={ERROR_CLASS}>
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="q-product" className={LABEL_CLASS}>
            Sản phẩm quan tâm
          </label>
          <div className="relative flex items-center">
            <select
              id="q-product"
              className={`${FIELD_CLASS} cursor-pointer appearance-none pr-12`}
              {...register("product")}
            >
              <option value="">Chọn dòng sản phẩm</option>
              {QUOTE_PRODUCTS.map((product) => (
                <option key={product.value} value={product.value}>
                  {product.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2 size-5 text-on-surface-variant"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="q-qty" className={LABEL_CLASS}>
            Số lượng dự kiến
          </label>
          <input
            id="q-qty"
            type="number"
            min={1}
            inputMode="numeric"
            placeholder="Ví dụ: 50"
            aria-invalid={errors.quantity ? true : undefined}
            aria-describedby={errors.quantity ? "q-qty-error" : undefined}
            className={FIELD_CLASS}
            {...register("quantity")}
          />
          {errors.quantity?.message && (
            <p id="q-qty-error" className={ERROR_CLASS}>
              {errors.quantity.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="q-note" className={LABEL_CLASS}>
          Ghi chú
        </label>
        <textarea
          id="q-note"
          rows={3}
          placeholder="Mô tả yêu cầu về chất liệu vải, màu sắc, vị trí in/thêu logo hoặc thời gian nhận hàng dự kiến..."
          aria-invalid={errors.note ? true : undefined}
          aria-describedby={errors.note ? "q-note-error" : undefined}
          className={`${FIELD_CLASS} resize-none`}
          {...register("note")}
        />
        {errors.note?.message && (
          <p id="q-note-error" className={ERROR_CLASS}>
            {errors.note.message}
          </p>
        )}
      </div>

      {submitted && (
        <p
          role="status"
          className="border border-primary bg-primary-fixed p-4 text-body-md text-on-primary-fixed"
        >
          Đã nhận yêu cầu. Đội ngũ T91 sẽ liên hệ và chuẩn bị mẫu vải trong 2 giờ làm việc.
        </p>
      )}

      <div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 text-label-lg font-medium tracking-[0.04em] text-primary-foreground uppercase transition-colors hover:bg-primary-strong"
        >
          Gửi yêu cầu báo giá
        </button>
      </div>
    </form>
  );
}
