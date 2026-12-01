export interface Advantage {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const ADVANTAGES: readonly Advantage[] = [
  {
    number: "01",
    title: "Vải tuyển chọn",
    description:
      "Nguồn vải cotton compact, piqué và micro-mesh đạt chuẩn độ bền màu và thoáng khí cao.",
  },
  {
    number: "02",
    title: "Xưởng riêng 60+ thợ",
    description:
      "Đội ngũ thợ may lành nghề vận hành dây chuyền chuyên môn hóa tại KCN Tân Bình.",
  },
  {
    number: "03",
    title: "Giá xưởng minh bạch",
    description:
      "Báo giá trực tiếp không qua trung gian, tối ưu ngân sách cho đơn hàng từ 20 đến 10.000+ áo.",
  },
  {
    number: "04",
    title: "Giao đúng hẹn",
    description:
      "Cam kết tiến độ sản xuất bằng hợp đồng rõ ràng, hỗ trợ đơn hàng gấp cho sự kiện.",
  },
  {
    number: "05",
    title: "In thêu tại chỗ",
    description:
      "Hệ thống thêu vi tính Tajima và in lụa, in chuyển nhiệt khép kín ngay tại xưởng.",
  },
  {
    number: "06",
    title: "Bảo hành 12 tháng",
    description:
      "Đổi mới 1-1 đối với lỗi đường may, hình in bong tróc hoặc sai lệch thông số kỹ thuật.",
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    step: "01",
    title: "Tư vấn",
    description:
      "Tiếp nhận yêu cầu số lượng, ngân sách và tư vấn chất liệu vải phù hợp nhất với mục đích sử dụng.",
  },
  {
    step: "02",
    title: "Thiết kế và mẫu",
    description:
      "Lên phối cảnh 2D/3D miễn phí và may áo mẫu thực tế để doanh nghiệp duyệt phom dáng, màu sắc.",
  },
  {
    step: "03",
    title: "Sản xuất",
    description:
      "Cắt rập, in thêu và may hàng loạt trên dây chuyền khép kín, kiểm tra KCS từng sản phẩm.",
  },
  {
    step: "04",
    title: "Giao hàng",
    description:
      "Đóng gói phân size theo phòng ban, giao tận nơi đúng hẹn và kích hoạt bảo hành 12 tháng.",
  },
] as const;

export const CLIENT_LOGOS: readonly string[] = [
  "KPMG Viet",
  "Techcombank",
  "VinGroup",
  "FPT Software",
  "Masan Group",
  "Saigon FC",
] as const;

export const TESTIMONIAL: Testimonial = {
  quote:
    "“T91 là đơn vị hiếm hoi xử lý được độ chính xác của phom dáng và màu sắc thương hiệu trên số lượng hơn 3.000 áo đồng phục. Từng đường may đều sắc nét như hàng thời trang cao cấp.”",
  author: "Nguyễn Minh Tuấn",
  role: "Giám đốc Nhân sự · Tập đoàn Công nghệ Phương Nam",
};

export const CONTACT = {
  hotline: "028 3812 3456",
  hotlineHref: "tel:02838123456",
  address: "42 Đường số 7, KCN Tân Bình, TP. Hồ Chí Minh",
  hours: "Thứ 2 – Thứ 7: 08:00 – 17:30",
  zaloHref: "https://zalo.me/02838123456",
  email: "hello@t91.vn",
  emailHref: "mailto:hello@t91.vn",
} as const;
