export interface ProductImage {
  src: string;
  alt: string;
}

export interface GalleryImage extends ProductImage {
  caption: string;
}

export interface ColorOption {
  name: string;
  /** Tailwind background class from the T91 palette. */
  swatchClass: string;
}

export interface PriceTier {
  range: string;
  /** Omitted for the top tier, which is quoted on request. */
  price?: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SizeRow {
  size: string;
  chestCm: number;
  lengthCm: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface DeliveredProject {
  client: string;
  quantity: string;
  title: string;
  /** Optional: cards without a photo render as text-only. */
  image?: ProductImage;
}

export interface Product {
  slug: string;
  /** Short label shown on cards, e.g. "SKU-01 · 100% Cotton Compact". */
  sku: string;
  name: string;
  description: string;
  image: ProductImage;
  /** Detail-page content. Every field is optional: sections without data are hidden. */
  detail: {
    code?: string;
    intro?: string;
    gallery?: readonly GalleryImage[];
    colors?: readonly ColorOption[];
    priceTiers?: readonly PriceTier[];
    specs?: readonly SpecRow[];
    sizes?: readonly SizeRow[];
    care?: readonly string[];
    faqs?: readonly Faq[];
    projects?: readonly DeliveredProject[];
  };
}

export const PRODUCTS: readonly Product[] = [
  {
    slug: "ao-thun",
    sku: "SKU-01 · 100% Cotton Compact",
    name: "Áo thun đồng phục công ty",
    description:
      "Phom dáng đứng chuẩn mực, bề mặt vải mịn kháng xù lông cho môi trường công sở hiện đại.",
    image: {
      src: "/images/t91/corporate-tee.jpg",
      alt: "Áo thun đồng phục cotton compact màu than chì gấp gọn trên bệ đá trắng ngà",
    },
    detail: {
      code: "AA-CT220",
      intro:
        "Thiết kế tối giản với phom dáng hiện đại, sử dụng chất liệu Cotton CVC 65/35 định lượng 220 gsm thoáng khí và giữ phom vượt trội cho môi trường làm việc năng động.",
      gallery: [
        {
          src: "/images/t91/ao-thun/lookbook.jpg",
          alt: "Nhân viên mặc áo thun đồng phục navy đứng trước tường thạch cao trắng ngà",
          caption: "01 / Lookbook — Phom dáng chuẩn",
        },
        {
          src: "/images/t91/ao-thun/front.jpg",
          alt: "Mặt trước áo thun đồng phục trắng ngà với cổ bo gân, đặt phẳng trên nền bê tông",
          caption: "02 / Mặt trước",
        },
        {
          src: "/images/t91/ao-thun/back.jpg",
          alt: "Mặt sau áo thun đồng phục xám than với đường may lai kép",
          caption: "03 / Mặt sau",
        },
        {
          src: "/images/t91/ao-thun/fabric.jpg",
          alt: "Cận cảnh bề mặt vải Cotton CVC 220 gsm màu xanh cobalt",
          caption: "04 / Cận cảnh chất vải",
        },
      ],
      colors: [
        { name: "Xanh Cobalt", swatchClass: "bg-primary-container" },
        { name: "Đen Than", swatchClass: "bg-on-surface" },
        { name: "Trắng Ngà", swatchClass: "bg-surface-container-lowest" },
        { name: "Xám Xi Măng", swatchClass: "bg-secondary" },
        { name: "Đỏ Đất", swatchClass: "bg-tertiary" },
      ],
      priceTiers: [
        { range: "20 – 49 áo", price: "145.000đ / áo" },
        { range: "50 – 199 áo", price: "125.000đ / áo" },
        { range: "Từ 200 áo trở lên" },
      ],
      specs: [
        { label: "Chất liệu", value: "Cotton CVC 65/35, 220 gsm" },
        { label: "Đặc tính", value: "Thoáng khí, ít nhăn, giữ form" },
        { label: "In / Thêu", value: "In lụa, in PET chuyển nhiệt, thêu vi tính" },
        { label: "Số lượng tối thiểu", value: "20 áo" },
        { label: "Thời gian sản xuất", value: "7–10 ngày làm việc" },
      ],
      sizes: [
        { size: "S", chestCm: 92, lengthCm: 66 },
        { size: "M", chestCm: 98, lengthCm: 69 },
        { size: "L", chestCm: 104, lengthCm: 72 },
        { size: "XL", chestCm: 110, lengthCm: 75 },
        { size: "XXL", chestCm: 116, lengthCm: 78 },
      ],
      care: [
        "Giặt máy ở nhiệt độ thường (tối đa 30°C), lộn trái áo trước khi giặt để bảo vệ bề mặt hình in.",
        "Không sử dụng chất tẩy rửa mạnh hoặc thuốc tẩy chứa Clo trực tiếp lên vải.",
        "Ủi ở nhiệt độ trung bình (tối đa 150°C), tránh ủi trực tiếp lên vị trí in PET hoặc in lụa.",
        "Phơi nơi thoáng mát, tránh ánh nắng gay gắt trực tiếp để giữ độ bền màu của sợi Cotton CVC.",
      ],
      faqs: [
        {
          question: "T91 có hỗ trợ may mẫu trước khi sản xuất hàng loạt không?",
          answer:
            "Có. Đối với các đơn hàng từ 50 áo trở lên, chúng tôi hỗ trợ may 01 áo mẫu hoàn chỉnh (bao gồm in/thêu logo) để quý doanh nghiệp duyệt chất liệu, màu sắc và phom dáng trước khi tiến hành sản xuất hàng loạt.",
        },
        {
          question: "Nên chọn in lụa, in PET hay thêu vi tính cho đồng phục công ty?",
          answer:
            "Thêu vi tính phù hợp với logo nhỏ ở ngực trái mang lại vẻ sang trọng và độ bền cao. In lụa tối ưu chi phí cho logo ít màu số lượng lớn, trong khi in PET chuyển nhiệt sắc nét cho các thiết kế nhiều màu sắc hoặc có hiệu ứng chuyển sắc.",
        },
        {
          question: "Thời gian giao hàng và chính sách bảo hành sản phẩm như thế nào?",
          answer:
            "Thời gian sản xuất tiêu chuẩn từ 7–10 ngày làm việc sau khi duyệt mẫu. Mọi sản phẩm đều được bảo hành 06 tháng đối với đường may, độ bền hình in/thêu và hỗ trợ đổi trả miễn phí nếu có lỗi kỹ thuật từ xưởng.",
        },
      ],
      projects: [
        {
          client: "Techcombank Digital",
          quantity: "500 áo",
          title: "Đồng phục sự kiện nội bộ & Team Building",
          image: {
            src: "/images/t91/ao-thun/project-techcombank.jpg",
            alt: "Chồng áo thun đồng phục navy thêu logo trắng xếp gọn trên bàn gỗ",
          },
        },
        {
          client: "Khai Minh Architecture",
          quantity: "120 áo",
          title: "Đồng phục văn phòng & Giám sát công trình",
          image: {
            src: "/images/t91/ao-thun/project-khai-minh.jpg",
            alt: "Hai kiến trúc sư mặc áo thun đồng phục xám than xem bản vẽ trong studio",
          },
        },
        {
          client: "Lacàph Specialty Coffee",
          quantity: "250 áo",
          title: "Đồng phục nhân viên chuỗi cửa hàng",
          image: {
            src: "/images/t91/ao-thun/project-lacaph.jpg",
            alt: "Barista mặc áo thun đồng phục trắng ngà in chữ đen trong quán cà phê",
          },
        },
      ],
    },
  },
  {
    slug: "ao-the-thao",
    sku: "SKU-02 · Micro-Mesh 160 GSM",
    name: "Áo thể thao thi đấu",
    description: "Thoát ẩm đa chiều, co giãn 4 chiều và in chuyển nhiệt sắc nét không phai màu.",
    image: {
      src: "/images/t91/sports-jersey.jpg",
      alt: "Cận cảnh áo thể thao micro-mesh màu xanh cobalt với đường may flatlock",
    },
    detail: {
      code: "AA-SP160",
      intro:
        "Áo thi đấu may từ vải Poly Micro-Mesh 160 gsm siêu nhẹ, thoát ẩm nhanh và co giãn 4 chiều. In chuyển nhiệt toàn thân giúp màu sắc, logo và số áo luôn sắc nét sau nhiều mùa giải.",
      gallery: [
        {
          src: "/images/t91/ao-the-thao/lookbook.jpg",
          alt: "Vận động viên mặc áo thi đấu xanh cobalt với các tấm lưới thoáng khí trên sân bê tông",
          caption: "01 / Lookbook — Thi đấu",
        },
        {
          src: "/images/t91/sports-jersey.jpg",
          alt: "Cận cảnh vải micro-mesh xanh cobalt và đường may flatlock trên vai áo",
          caption: "02 / Cận cảnh vải & đường may",
        },
      ],
      colors: [
        { name: "Xanh Cobalt", swatchClass: "bg-primary-container" },
        { name: "Trắng Ngà", swatchClass: "bg-surface-container-lowest" },
        { name: "Đen Than", swatchClass: "bg-on-surface" },
        { name: "Đỏ Đất", swatchClass: "bg-tertiary" },
      ],
      priceTiers: [
        { range: "20 – 49 áo", price: "165.000đ / áo" },
        { range: "50 – 199 áo", price: "139.000đ / áo" },
        { range: "Từ 200 áo trở lên" },
      ],
      specs: [
        { label: "Chất liệu", value: "Poly Micro-Mesh 160 gsm (100% polyester)" },
        { label: "Đặc tính", value: "Thoát ẩm nhanh, co giãn 4 chiều, siêu nhẹ" },
        { label: "In / Thêu", value: "In chuyển nhiệt toàn thân, in decal tên và số áo" },
        { label: "Số lượng tối thiểu", value: "20 áo" },
        { label: "Thời gian sản xuất", value: "5–7 ngày làm việc" },
      ],
      sizes: [
        { size: "S", chestCm: 94, lengthCm: 68 },
        { size: "M", chestCm: 100, lengthCm: 70 },
        { size: "L", chestCm: 106, lengthCm: 72 },
        { size: "XL", chestCm: 112, lengthCm: 74 },
        { size: "XXL", chestCm: 118, lengthCm: 76 },
      ],
      care: [
        "Giặt ngay sau khi thi đấu bằng nước lạnh (tối đa 30°C) để mồ hôi không bám lâu trên sợi vải.",
        "Không dùng nước xả vải: lớp xả làm bít lỗ lưới và giảm khả năng thoát ẩm.",
        "Không ủi trực tiếp lên vùng in chuyển nhiệt; nếu cần, ủi mặt trái ở nhiệt độ thấp (tối đa 110°C).",
        "Phơi trong bóng râm, tránh máy sấy nhiệt cao để giữ độ co giãn của sợi polyester.",
      ],
      faqs: [
        {
          question: "Có in được tên và số riêng cho từng cầu thủ không?",
          answer:
            "Có. T91 nhận danh sách tên, số áo và size theo file Excel, in decal hoặc in chuyển nhiệt riêng cho từng áo mà không tính thêm phí thiết kế.",
        },
        {
          question: "In chuyển nhiệt toàn thân có bị bong hoặc phai màu không?",
          answer:
            "Mực in thăng hoa ngấm vào sợi polyester nên không bong tróc, không nứt và giữ màu sau nhiều lần giặt. Đây là kỹ thuật tiêu chuẩn cho áo thi đấu chuyên nghiệp.",
        },
        {
          question: "Đội cần gấp cho giải đấu thì sản xuất nhanh nhất bao lâu?",
          answer:
            "Với đơn dưới 50 áo và mẫu thiết kế đã duyệt, T91 hỗ trợ sản xuất gấp trong 3–4 ngày làm việc. Vui lòng liên hệ hotline để xác nhận lịch xưởng.",
        },
      ],
      projects: [
        {
          client: "CLB Bóng đá Phú Nhuận",
          quantity: "60 áo",
          title: "Bộ áo sân nhà & sân khách mùa giải 2026",
        },
        {
          client: "Sunrise Run Saigon",
          quantity: "1.200 áo",
          title: "Áo chạy bộ phát cho vận động viên tham gia giải",
        },
        {
          client: "Giải Futsal Doanh nghiệp",
          quantity: "320 áo",
          title: "Áo thi đấu cho 16 đội tham dự giải nội bộ",
        },
      ],
    },
  },
  {
    slug: "ao-polo",
    sku: "SKU-03 · Piqué 240 GSM",
    name: "Áo polo đồng phục",
    description: "Cổ dệt cứng cáp giữ phom sau nhiều lần giặt, phù hợp gặp gỡ đối tác và sự kiện.",
    image: {
      src: "/images/t91/corporate-polo.jpg",
      alt: "Áo polo đồng phục màu trắng ngà đặt phẳng trên mặt bàn bê tông tối giản",
    },
    detail: {
      code: "AA-PL240",
      intro:
        "Áo polo may từ vải cá sấu CVC 65/35 dệt piqué 240 gsm, cổ và bo tay dệt gân cứng cáp. Lựa chọn lịch sự cho đội ngũ kinh doanh, lễ tân và các sự kiện gặp gỡ đối tác.",
      gallery: [
        {
          src: "/images/t91/ao-polo/lookbook.jpg",
          alt: "Nhân viên văn phòng mặc áo polo trắng ngà viền cổ navy trước nền trung tính",
          caption: "01 / Lookbook — Văn phòng",
        },
        {
          src: "/images/t91/corporate-polo.jpg",
          alt: "Áo polo đồng phục trắng ngà đặt phẳng trên mặt bàn bê tông",
          caption: "02 / Mặt trước",
        },
      ],
      colors: [
        { name: "Trắng Ngà", swatchClass: "bg-surface-container-lowest" },
        { name: "Xanh Cobalt", swatchClass: "bg-primary-container" },
        { name: "Đen Than", swatchClass: "bg-on-surface" },
        { name: "Xám Xi Măng", swatchClass: "bg-secondary" },
      ],
      priceTiers: [
        { range: "30 – 49 áo", price: "195.000đ / áo" },
        { range: "50 – 199 áo", price: "172.000đ / áo" },
        { range: "Từ 200 áo trở lên" },
      ],
      specs: [
        { label: "Chất liệu", value: "Cá sấu CVC 65/35 dệt piqué, 240 gsm" },
        { label: "Đặc tính", value: "Đứng phom, cổ dệt không quăn, ít xù lông" },
        { label: "In / Thêu", value: "Thêu vi tính, in lụa, in PET chuyển nhiệt" },
        { label: "Số lượng tối thiểu", value: "30 áo" },
        { label: "Thời gian sản xuất", value: "10–12 ngày làm việc" },
      ],
      sizes: [
        { size: "S", chestCm: 94, lengthCm: 66 },
        { size: "M", chestCm: 100, lengthCm: 68 },
        { size: "L", chestCm: 106, lengthCm: 70 },
        { size: "XL", chestCm: 112, lengthCm: 72 },
        { size: "XXL", chestCm: 118, lengthCm: 74 },
      ],
      care: [
        "Giặt ở nhiệt độ tối đa 30°C, cài khuy và lộn trái áo trước khi giặt để giữ phom cổ.",
        "Không vắt xoắn mạnh phần cổ và bo tay; giũ phẳng ngay sau khi giặt.",
        "Ủi ở nhiệt độ trung bình (tối đa 150°C), tránh ủi trực tiếp lên vị trí thêu logo.",
        "Phơi bằng móc áo nơi thoáng mát, tránh nắng gắt để vải cá sấu không ngả màu.",
      ],
      faqs: [
        {
          question: "Có thể đổi màu cổ và bo tay khác màu thân áo không?",
          answer:
            "Có. Cổ và bo tay được dệt riêng nên có thể phối màu hoặc dệt sọc theo nhận diện thương hiệu, áp dụng cho đơn từ 100 áo trở lên.",
        },
        {
          question: "Logo trên áo polo nên thêu hay in?",
          answer:
            "Thêu vi tính ở ngực trái là lựa chọn phổ biến nhất cho polo vì sang trọng và bền theo thời gian. In PET phù hợp khi logo nhiều màu hoặc có chi tiết nhỏ khó thêu.",
        },
        {
          question: "Áo polo có size riêng cho nữ không?",
          answer:
            "Có. T91 có rập polo nữ với eo chiết nhẹ và tay ngắn hơn, cùng chất liệu và màu sắc với rập nam để đồng bộ toàn đội ngũ.",
        },
      ],
      projects: [
        {
          client: "An Phát Logistics",
          quantity: "450 áo",
          title: "Đồng phục khối văn phòng & điều phối kho",
        },
        {
          client: "Hội nghị Đối tác Minh Long",
          quantity: "200 áo",
          title: "Áo polo cho ban tổ chức và lễ tân sự kiện",
        },
        {
          client: "Nha khoa Smile Care",
          quantity: "80 áo",
          title: "Đồng phục tư vấn viên tại 5 chi nhánh",
        },
      ],
    },
  },
] as const;

export function productHref(slug: string): string {
  return `/san-pham/${slug}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
