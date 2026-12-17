import Link from 'next/link';
import { BookOpen, Cloud, GraduationCap, Network, Terminal } from 'lucide-react';

const COLLECTIONS = [
  {
    title: 'LPIC-1',
    subtitle: 'Linux Administrator',
    description:
      'Ghi chú song ngữ EN/VI theo chuẩn mục tiêu thi LPIC-1 (System Architecture, GNU/Unix, Devices, ...).',
    href: '/lpic',
    icon: Terminal,
    badge: 'Song ngữ EN/VI',
  },
  {
    title: 'CCNA',
    subtitle: 'Cisco Networking',
    description:
      'Kiến thức mạng máy tính, routing & switching, bảo mật cơ bản và tự động hoá mạng theo lộ trình CCNA.',
    href: '/ccna',
    icon: Network,
    badge: 'Đang cập nhật',
  },
  {
    title: 'AWS',
    subtitle: 'Cloud Architecture',
    description:
      'Tổng hợp dịch vụ cốt lõi, kiến trúc đám mây, bảo mật và thực hành chuẩn bị chứng chỉ AWS.',
    href: '/aws',
    icon: Cloud,
    badge: 'Đang cập nhật',
  },
  {
    title: 'PTIT',
    subtitle: 'Môn học đại học',
    description:
      'Tóm tắt công thức, bài tập và sơ đồ cho Kiến trúc máy tính, Vi xử lý, Toán rời rạc và các môn chuyên ngành.',
    href: '/ptit',
    icon: GraduationCap,
    badge: 'Tiếng Việt + Toán',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-16 sm:py-20">
      <section className="mb-14 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-secondary/60 px-3 py-1 text-xs font-medium text-fd-muted-foreground">
          <BookOpen className="size-3.5 text-fd-primary" />
          <span>Study Notes · EN / VI</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-fd-foreground sm:text-4xl">
          VietNote15t12
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-fd-muted-foreground">
          Không gian lưu trữ ghi chú học tập cho chứng chỉ hệ thống, mạng, đám mây và các môn
          học PTIT. Tài liệu song ngữ mặc định hiển thị tiếng Anh, hỗ trợ đối chiếu bản dịch tiếng
          Việt chuẩn bị sẵn.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {COLLECTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-xl border border-fd-border bg-fd-card p-6 transition-all duration-200 hover:border-fd-primary/40 hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg border border-fd-border bg-fd-secondary/60 text-fd-primary transition-colors group-hover:bg-fd-primary/10">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-fd-foreground">
                        {item.title}
                      </h2>
                      <p className="text-xs text-fd-muted-foreground">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-fd-secondary px-2.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
                    {item.badge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-fd-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 text-xs font-medium text-fd-primary group-hover:underline">
                Mở tài liệu →
              </div>
            </Link>
          );
        })}
      </section>

      <footer className="mt-auto border-t border-fd-border pt-8 text-sm text-fd-muted-foreground">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs">VietNote15t12 · Built with Fumadocs</p>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <a
              href="https://github.com/viet15t12/VietNote15t12"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              Mã nguồn web
            </a>
            <a
              href="https://github.com/viet15t12/TurtleDeck_exam"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              TurtleDeck Exam
            </a>
            <a
              href="https://github.com/viet15t12/TurtleDeck"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              TurtleDeck
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
