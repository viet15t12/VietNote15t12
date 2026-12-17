# SPEC: Chuyển VietNote15t12 từ MkDocs Material sang Fumadocs

Phiên bản: v1.0 (đã chốt) · Ngày: 2026-12-18

## 1. Mục tiêu

- Giao diện **ưa nhìn hơn** bản Material for MkDocs mặc định hiện tại.
- **Tập trung nhiều loại tài liệu** vào một site: LPIC, CCNA, AWS, ghi chú các môn PTIT, mở rộng thêm sau này.
- Giữ nguyên tính năng song ngữ: mặc định hiện tiếng Anh, có nút dịch và bôi đen để xem bản dịch tiếng Việt chuẩn bị sẵn (không dùng dịch của trình duyệt).
- Vẫn deploy trên **GitHub Pages** tại `https://viet15t12.github.io/VietNote15t12/`.
- Hỗ trợ cả tài liệu không song ngữ.

## 2. Hiện trạng

- Material for MkDocs 9.8.1 (mkdocs 1.6.1), repo `viet15t12/VietNote15t12`.
- Nav hiện tại: Trang chủ → LPIC-1 (`topic-101-system-architecture.md`) · CCNA · AWS · PTIT (Kiến trúc máy tính, Vi xử lý, Toán rời rạc — có nhiều công thức toán MathJax và ảnh SVG/PNG/JPG).
- Nguồn md song ngữ: cặp dòng EN/VI ngăn bằng `<br>`, xử lý qua `hooks/bilingual.py` (EN màu RoyalBlue, VI màu xám `#374151`), cách ly môn qua `hooks/course_isolation.py`.
- Footer có link tới repo web, TurtleDeck Exam (ngân hàng đề), TurtleDeck (app luyện tập).

## 3. Phạm vi

**Trong phạm vi**
- Dự án Fumadocs (Next.js App Router) build static.
- Cấu trúc nhiều bộ tài liệu (root folder / sidebar tabs).
- Component và plugin song ngữ.
- Tìm kiếm static.
- Workflow GitHub Actions deploy Pages.
- Chuyển thử Topic 101, sau đó chuyển hàng loạt.

**Ngoài phạm vi (giai đoạn này)**
- Quiz tương tác, liên kết TurtleDeck (để giai đoạn sau).
- Đăng nhập, bình luận, bất cứ thứ gì cần server.

## 4. Kiến trúc

| Hạng mục | Lựa chọn |
| --- | --- |
| Framework | Next.js (App Router) + Fumadocs (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`) |
| Ngôn ngữ nội dung | MDX (`.mdx` hoàn toàn) + `remark-math` / `rehype-katex` cho công thức toán (PTIT) |
| Style | Tailwind CSS theo mặc định của Fumadocs, preset theme tuỳ chọn |
| Build | `output: 'export'` ra thư mục `out/` |
| Tìm kiếm | Search static (Orama), index sinh lúc build, tìm phía trình duyệt |
| Deploy | GitHub Actions → GitHub Pages (Source: GitHub Actions) |

Lưu ý: phiên bản và API Fumadocs thay đổi theo thời gian, cần đối chiếu tài liệu chính thức khi dựng.

### 4.1 `next.config.mjs`

```js
import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

export default withMDX({
  output: 'export',
  basePath: '/VietNote15t12', // bỏ nếu dùng domain riêng
  trailingSlash: true,
  images: { unoptimized: true },
});
```

## 5. Cấu trúc nội dung

```
content/docs/
  meta.json                 # danh sách các bộ tài liệu
  lpic/
    meta.json               # root: true, title "LPIC-1"
    index.mdx
    topic-101-system-architecture.mdx
  ccna/
    meta.json
    index.mdx
  aws/
    meta.json
    index.mdx
  ptit/
    meta.json
    index.mdx
    ktmt/
      tong_hop_cong_thuc_va_dang_bai_ktmt.mdx
    vi_xu_ly/
      chapter_2_summary.mdx
    toan_roi_lac/
      index.mdx
      chuong-1-to-hop-va-logic.mdx
      chuong-2-do-thi-va-bieu-dien.mdx
      chuong-3-do-thi-euler-va-hamilton.mdx
```

- Mỗi bộ tài liệu là một **root folder** (`"root": true` trong `meta.json`) để sidebar có bộ chuyển giữa LPIC / CCNA / AWS / PTIT, mỗi bộ có cây mục lục riêng.
- Giữ nguyên cấu trúc file theo lựa chọn nội dung hiện tại (không tự ý tách nhỏ `topic-101-system-architecture.mdx`).
- Mount docs ở root URL (`/` thay vì `/docs`) để **khớp 100% URL cũ của MkDocs** (`/lpic/topic-101-system-architecture/`, `/ptit/toan_roi_lac/chuong-1-to-hop-va-logic/`, ...), không cần tạo trang redirect.
- Ảnh tĩnh của các môn (ví dụ `ptit/toan_roi_lac/img/`, `ptit/vi_xu_ly/img/`) đặt trong `public/` (hoặc import trực tiếp) để tương thích static export với `basePath: '/VietNote15t12'`.
- Frontmatter mỗi file: `title`, `description`, và `bilingual: true|false`.
- Thêm một bộ mới = thêm một thư mục có `meta.json`, không sửa cấu hình chung.

## 6. Song ngữ

### 6.1 Quy ước nguồn (giữ tương thích file hiện có)

Mỗi cặp EN/VI nằm trong cùng một đoạn, một mục danh sách hoặc một ô bảng, ngăn bằng `<br>`:

```
Bật/tắt thiết bị tích hợp.  → viết dạng: Enable and disable integrated peripherals.<br>Bật/tắt thiết bị ngoại vi tích hợp.
```

Dòng đầu là EN, dòng sau là VI. Bỏ màu LaTeX `\color` khỏi nguồn; màu do CSS đảm nhiệm.

### 6.2 Remark plugin `remark-bilingual`

- Chạy trên file có `bilingual: true`.
- Với mỗi paragraph / list item / table cell có `<br>` ngăn cặp: tách thành
  `<span data-lang="en">…</span><span data-lang="vi">…</span>`.
- Bỏ qua code block, inline code, tiêu đề và những chỗ không có cặp.
- Cặp nằm trong cùng một khối để chức năng bôi đen biết bản dịch tương ứng.
- Tuỳ chọn: component `<T en="..." vi="..." />` cho trường hợp phức tạp mà plugin không tách được.

### 6.3 Chế độ hiển thị

Thuộc tính `data-lang-mode` trên `<html>`, lưu trong `localStorage`:

| Chế độ | Hành vi |
| --- | --- |
| `en` (mặc định) | Chỉ hiện EN |
| `both` | Hiện EN và VI (VI màu xám, nhỏ hơn) |
| `vi` | Chỉ hiện VI |

- Nút chuyển chế độ đặt ở thanh trên (navbar), thể hiện rõ chế độ hiện tại.
- Trang không song ngữ không hiện nút này.

### 6.4 Bôi đen hiện bản dịch

- Lắng nghe `mouseup`/`selectionchange` trên vùng nội dung.
- Tìm phần tử cặp gần nhất chứa vùng chọn (`[data-lang]`'s parent) và hiện popover chứa bản VI tương ứng, đặt cạnh vùng chọn.
- Vùng chọn nằm trong chế độ `vi` hoặc ngoài cặp thì không hiện popover.
- Hoạt động trên màn hình cảm ứng (chạm giữ để chọn).
- Đóng popover khi click ra ngoài hoặc nhấn `Esc`.
- Lưu ý: popover hiện theo **cặp dòng** đã chuẩn bị, không dịch riêng phần chữ được chọn.

### 6.5 Không dùng

Dịch tự động của trình duyệt. Thêm `translate="no"` / meta `google: notranslate` để trình duyệt không tự đề nghị dịch.

## 7. Giao diện

- Dùng layout Docs của Fumadocs, phong cách **sang trọng, tinh tế, phù hợp tài liệu học tập, không gây mỏi mắt** (tương phản dịu, typography rõ ràng: Inter cho nội dung, JetBrains Mono cho code).
- Dark mode theo hệ thống, có nút chuyển.
- Bảng: viền mảnh, hàng xen kẽ nhẹ, cuộn ngang trên màn hình nhỏ.
- Code block: có nút copy, hiện tên file hoặc ngôn ngữ, highlight bằng Shiki.
- Callout (cảnh báo, ghi chú) thay cho admonition của Material.
- Trang chủ: thẻ (card) cho từng bộ tài liệu (LPIC, CCNA, AWS, PTIT).
- Footer giữ ba link: web nguồn, TurtleDeck Exam, TurtleDeck.
- Logo hiện tại (`assets/img/logo.svg`) giữ lại.

## 8. Tìm kiếm

- Search static, index sinh lúc build, thử cả tiếng Anh lẫn tiếng Việt.
- Chỉ lập chỉ mục text của bản EN và VI (không lập chỉ mục trùng lặp thẻ).
- Phạm vi mặc định là bộ tài liệu đang xem, có tuỳ chọn tìm toàn site.

## 9. Deploy

`.github/workflows/deploy.yml`:

1. Trigger: `push` lên `main` và `workflow_dispatch`.
2. Bước: checkout → setup Node (LTS) → `npm ci` → `npm run build` → `actions/upload-pages-artifact` (path `out`) → `actions/deploy-pages`.
3. Quyền: `pages: write`, `id-token: write`, `contents: read`.
4. Settings → Pages → Source: **GitHub Actions**.
5. Thêm file `out/.nojekyll` (hoặc `public/.nojekyll`) để Pages không xử lý lại.
6. Mount docs tại `/` (trên `basePath: '/VietNote15t12'`) và giữ nguyên tên file nên toàn bộ URL cũ của MkDocs được giữ nguyên 100%, không cần redirect.

## 10. Kế hoạch triển khai

| Giai đoạn | Việc | Kết quả |
| --- | --- | --- |
| 0 | Chốt các câu hỏi mục 11 | Spec v1.0 (đã xong) |
| 1 | Tạo branch `mkdocs-legacy` lưu bản cũ, dựng project Fumadocs trên repo này (branch mới), cấu hình static export, workflow deploy, trang chủ + root LPIC | Site rỗng deploy được lên Pages |
| 2 | Viết `remark-bilingual`, nút chế độ, popover bôi đen | Song ngữ chạy trên trang thử |
| 3 | Chuyển Topic 101 (`topic-101-system-architecture.mdx`) | So sánh với bản MkDocs |
| 4 | Tinh chỉnh giao diện, search, dark mode, mobile | Đạt tiêu chí mục 12 |
| 5 | Chuyển hàng loạt LPIC, CCNA, AWS, PTIT; viết script chuyển đổi nếu cần | Toàn bộ nội dung trên site mới |
| 6 | Chuyển domain/URL chính thức, lưu trữ MkDocs cũ ở branch riêng | Hoàn tất |

Nên giữ MkDocs ở branch `mkdocs-legacy` cho tới khi site mới ổn định.

## 11. Các quyết định đã chốt

1. **Định dạng file:** Chuyển hẳn sang `.mdx`.
2. **Tổ chức file Topic 101:** Giữ nguyên cấu trúc 1 file (`topic-101-system-architecture.mdx`) theo nội dung người dùng chọn, không tách nhỏ.
3. **Chế độ song ngữ mặc định:** Mặc định `en` cho lần đầu vào, nhớ lựa chọn của người đọc trong `localStorage` giữa các lần truy cập *(theo đề xuất — có thể đổi nếu bạn muốn luôn reset về EN)*.
4. **Redirect URL MkDocs cũ:** Đã kiểm tra `mkdocs.yml` — hiện có 11 route (`/lpic/`, `/lpic/topic-101-system-architecture/`, `/ccna/`, `/aws/`, `/ptit/`, các môn KTMT, Vi xử lý, Toán rời rạc). Khi mount docs tại `/` và giữ nguyên cấu trúc tên file, **100% URL cũ khớp hoàn toàn**, không cần redirect.
5. **Đường dẫn deploy:** Giữ nguyên `https://viet15t12.github.io/VietNote15t12/` (`basePath: '/VietNote15t12'`).
6. **Phong cách giao diện:** Sang trọng, phù hợp, dễ đọc, không gây khó nhìn (hài hoà cả light mode lẫn dark mode).
7. **Nơi triển khai:** Dựng trực tiếp trên repo `VietNote15t12` (lưu bản MkDocs ở branch `mkdocs-legacy`, làm bản Fumadocs trên branch mới rồi merge khi ổn định).

## 12. Tiêu chí hoàn thành

- Build thành công trên GitHub Actions, trang vào được tại URL Pages.
- Topic 101 hiển thị đủ nội dung như bản MkDocs, bảng và code block không vỡ.
- Mặc định hiện EN; nút chuyển `en/both/vi` hoạt động và nhớ lựa chọn.
- Bôi đen một câu có cặp EN/VI thì hiện bản VI; hoạt động trên điện thoại.
- Tìm kiếm trả về kết quả đúng ở cả EN và VI.
- Thanh chuyển giữa LPIC / CCNA / AWS / PTIT hoạt động; thêm bộ mới không phải sửa mã.
- Dark mode và mobile dùng được.
- Trang không song ngữ không hiện nút dịch và không lỗi.