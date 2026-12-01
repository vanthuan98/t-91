# T91 — website đồng phục doanh nghiệp & trang phục thể thao

Website cho xưởng may T91, dựng trên Next.js 16 App Router với feature-based structure.
Nội dung tiếng Việt, chưa có lớp i18n. Gồm 3 loại trang:

- `/` — landing page, có form yêu cầu báo giá.
- `/san-pham/[slug]` — chi tiết sản phẩm (`ao-thun`, `ao-the-thao`, `ao-polo`).
- `/lien-he` — thông tin liên hệ, bản đồ và form báo giá.

## Tech stack

| Thành phần      | Lựa chọn                                                |
| --------------- | ------------------------------------------------------- |
| Framework       | Next.js `16.4.6` (App Router, Turbopack, static export) |
| Ngôn ngữ        | TypeScript `strict`                                     |
| UI              | Tailwind CSS v4 + shadcn/ui (`radix-nova` preset)       |
| Form            | React Hook Form + Zod                                   |
| Test            | Vitest + React Testing Library                          |
| Package manager | pnpm 11                                                 |

Yêu cầu môi trường: **Node.js >= 22.13** (do jsdom 29), **pnpm 11**.

## Các lệnh khởi tạo (theo thứ tự đã dùng)

```bash
# 1. Scaffold Next.js
pnpm create next-app@16.4.6 . --ts --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --use-pnpm --empty --disable-git --yes

# 2. shadcn/ui (base Radix, preset Nova, CSS variables)
pnpm dlx shadcn@latest init -b radix -p nova -y --no-monorepo --css-variables

# 3. shadcn/ui components dùng trong app
pnpm dlx shadcn@latest add button card badge input select label skeleton separator -y

# 4. Runtime dependencies
pnpm add react-hook-form zod @hookform/resolvers

# 5. Dev dependencies (test + lint + format)
pnpm add -D vitest @vitejs/plugin-react jsdom@29.0.1 @testing-library/react \
  @testing-library/dom @testing-library/jest-dom @testing-library/user-event \
  @vitest/coverage-v8 prettier prettier-plugin-tailwindcss eslint-config-prettier
```

Sau khi scaffold, `components.json` được sửa alias cho khớp cấu trúc feature-based
(`@/shared/components`, `@/shared/components/ui`, `@/shared/hooks`).

## Scripts

```bash
pnpm dev            # dev server (http://localhost:3000)
pnpm build          # static export → thư mục out/
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm test           # Vitest (run once)
pnpm test:watch     # Vitest watch
pnpm test:coverage  # coverage (v8)
pnpm format         # Prettier write
pnpm check          # lint + typecheck + test
```

## Cấu trúc thư mục

```text
.
├── public/images/t91/            # Ảnh landing page (hero, sản phẩm)
├── src/
│   ├── app/
│   │   ├── globals.css           # Tailwind v4 + token shadcn + token T91 (@theme)
│   │   ├── layout.tsx            # Root layout: lang="vi", font, header/footer
│   │   ├── page.tsx              # Trang chủ (ghép các section từ features/home)
│   │   ├── san-pham/[slug]/      # Chi tiết sản phẩm
│   │   ├── lien-he/              # Liên hệ
│   │   ├── error.tsx             # Error boundary
│   │   └── not-found.tsx         # 404
│   ├── features/
│   │   ├── home/                 # content.ts (ưu điểm, quy trình, CONTACT) + section trang chủ
│   │   ├── products/             # content.ts (PRODUCTS) + section trang chi tiết
│   │   └── contact/              # ContactDetails (thông tin + bản đồ)
│   ├── lib/utils.ts              # cn() helper (shadcn)
│   └── shared/
│       ├── components/           # Header, Footer, MainNav, Breadcrumb, Container, PageSection, ui/
│       └── hooks/                # (dành cho hook dùng chung)
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── tsconfig.json
├── vitest.config.mts
└── vitest.setup.ts
```

## Build & deploy (SSG)

Website là static export (`output: "export"` trong `next.config.ts`), toàn bộ nội dung là
dữ liệu tĩnh trong các file `content.ts`, không gọi API.

- `pnpm build` sinh HTML/CSS/JS vào `out/`: mỗi route một file `.html` và `404.html`.
- Deploy `out/` lên bất kỳ static host nào (Vercel, Netlify, Cloudflare Pages, S3, Nginx).
  Host cần trả `lien-he.html` cho URL `/lien-he` (clean URLs) và dùng `404.html` cho trang
  không tồn tại.
- Xem thử bản build ở máy: `pnpm dlx serve out`.
- Ảnh không được tối ưu lúc runtime (`images.unoptimized`), nên ảnh trong `public/` cần được
  nén và resize sẵn trước khi thêm vào.

## Test

- `src/features/products/components/product-sections.test.tsx` — trang chi tiết hiện đủ
  section khi có dữ liệu, và ẩn các section thiếu dữ liệu.

## Ghi chú thiết kế

1. **Copy hardcode, chưa có i18n** — nội dung trang chủ gom ở `features/home/content.ts`.
   Khi cần đa ngôn ngữ, có thể thêm `next-intl` (routing `[locale]`, `messages/*.json`).
2. **Giới hạn độ rộng nội dung** — token `--container-page` (80rem) trong `@theme` sinh ra
   class `max-w-page`; `Container` dùng nó cho header, footer và mọi section. Nền và đường
   kẻ của `PageSection` vẫn tràn hết màn hình.
3. **Hai bộ design token** — trang chủ và header/footer dùng token kiểu Material khai báo
   trong `@theme` (`bg-surface-container-low`, `text-on-surface`, `text-body-md`, ...);
   trang lỗi/404 và primitive shadcn dùng token shadcn (`text-muted-foreground`, ...).
4. **shadcn/ui preset `radix-nova`** — dùng `cn` (package mới của shadcn, thay
   `clsx + tailwind-merge`) và `radix-ui` monolith; component nằm ở
   `src/shared/components/ui`.
5. **jsdom pin `29.x`** — jsdom 30/31 yêu cầu Node >= 22.22 và kéo `undici` 8.14
   (Node >= 22.19), không chạy trên Node 22.14 của môi trường hiện tại.
6. **`pnpm-workspace.yaml` khai báo `allowBuilds`** — pnpm 11 chặn postinstall script
   mặc định; các package không cần build native được khai báo `false` để install
   không lỗi.

## Hạn chế đã biết

- Form báo giá chỉ validate (React Hook Form + Zod) rồi hiện thông báo đã gửi ở client.
  Site tĩnh không có server, nên muốn nhận yêu cầu thật cần dịch vụ form bên ngoài.
- Nội dung chi tiết của áo thể thao và áo polo (giá, thông số, size, FAQ, dự án đã giao)
  là **nội dung mẫu**, cần doanh nghiệp duyệt lại trong `features/products/content.ts`.
  Dự án đã giao của 2 sản phẩm này chưa có ảnh nên hiển thị dạng chữ.
