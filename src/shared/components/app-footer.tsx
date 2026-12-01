import Link from "next/link";
import { Container } from "./container";

const COMPANY = {
  name: "Công ty TNHH May Mặc T91",
  taxId: "MST: 0312345678",
  address: "42 Đường số 7, KCN Tân Bình, TP. Hồ Chí Minh",
  hours: "Thứ 2 – Thứ 7: 08:00 – 17:30",
} as const;

const HOTLINE = "028 3812 3456";
const HOTLINE_HREF = "tel:02838123456";
const ZALO_HREF = "https://zalo.me/02838123456";
const EMAIL_HREF = "mailto:hello@t91.vn";

export function AppFooter() {
  // Static export: evaluated at build time, so the year updates on the next deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-outline-variant bg-surface py-16">
      <Container>
        <div className="grid grid-cols-1 gap-6 border-b border-outline-variant pb-8 md:grid-cols-12">
          <div className="flex flex-col gap-2 md:col-span-5">
            <span className="text-headline-sm font-medium tracking-tight uppercase">
              {COMPANY.name}
            </span>
            <p className="text-body-sm text-on-surface-variant">{COMPANY.taxId}</p>
            <p className="text-body-sm text-on-surface-variant">{COMPANY.address}</p>
            <p className="text-body-sm text-on-surface-variant">{COMPANY.hours}</p>
          </div>

          <div className="flex flex-col gap-2 md:col-span-4">
            <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface uppercase">
              Liên kết
            </span>
            <nav aria-label="Liên kết chân trang" className="flex flex-col gap-1">
              <Link
                href="/#san-pham"
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                Dòng sản phẩm
              </Link>
              <Link
                href="/#quy-trinh"
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                Quy trình sản xuất
              </Link>
              <Link
                href="/#bao-gia"
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                Nhận báo giá
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <span className="text-label-sm font-semibold tracking-[0.08em] text-on-surface uppercase">
              Kết nối
            </span>
            <div className="flex flex-col gap-1">
              <a
                href={HOTLINE_HREF}
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                Hotline: {HOTLINE}
              </a>
              <a
                href={ZALO_HREF}
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                Zalo
              </a>
              <a
                href={EMAIL_HREF}
                className="text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                hello@t91.vn
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm text-on-surface-variant">
            © {year} {COMPANY.name}. Bảo lưu mọi quyền.
          </p>
          <p className="text-label-sm tracking-[0.08em] text-on-surface-variant uppercase">
            Sản xuất tại TP. Hồ Chí Minh
          </p>
        </div>
      </Container>
    </footer>
  );
}
