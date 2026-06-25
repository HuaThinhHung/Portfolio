import { Circle, Cpu, Lock, Sparkles, Zap } from "lucide-react";
import { ScrollView } from "./scroll-view";
import Image from "next/image";

const ourPrinciples = [
  {
    title: "Code sạch, dễ bảo trì",
    description:
      "Mỗi component và section tách riêng, đặt tên rõ ràng, dễ mở rộng và bàn giao.",
  },
  {
    title: "SEO, hiệu năng & UX",
    description:
      "Mobile-first, performance-first, đặt trải nghiệm người dùng làm trọng tâm.",
  },
  {
    title: "Triển khai được ngay",
    description:
      "Ưu tiên giải pháp thực tế, hạn chế over-engineering, tập trung vào kết quả.",
  },
  {
    title: "Hướng tới kinh doanh",
    description:
      "Mọi quyết định kỹ thuật đều phục vụ tăng chuyển đổi và doanh thu thực tế.",
  },
];

export default function ContentSection() {
  return (
    <section className="py-16 md:py-32" id="about">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-12">
        <div className="mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <ScrollView>
            <h2 className="text-balance text-4xl font-medium lg:text-5xl">
              Giới thiệu
            </h2>
          </ScrollView>
          <ScrollView>
            <p>
              Tôi là Hứa Thịnh Hưng, hiện là IT Executive tại HUSSIO — thương
              hiệu thời trang nam smart casual. Công việc của tôi trải dài từ
              phát triển website Shopify và Next.js, tối ưu SEO/CRO, đến xây
              dựng các quy trình tự động hóa bằng AI. Tôi tin rằng kỹ thuật tốt
              phải đi cùng kết quả kinh doanh thực tế.
            </p>
          </ScrollView>
        </div>
        <ScrollView>
          <Image
            className="rounded-(--radius) grayscale-75 object-cover aspect-[16/9] w-full"
            src="/images/office.jpeg"
            alt="team image"
            height="480"
            width="720"
            loading="lazy"
          />
        </ScrollView>
        <ScrollView>
          <div className="relative mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4">
            {ourPrinciples.map((principle, index) => (
              <div className="space-y-3" key={index}>
                <div className="flex items-center gap-2">
                  <Circle className="size-4" />
                  <h3 className="text-sm font-medium">{principle.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollView>
      </div>
    </section>
  );
}
