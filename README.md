# Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu

> **Nhóm chuyên môn:** Bất động sản, Xây dựng & Đấu thầu | **Kho độc lập:** `vbc-official/reb-bidding-joint-venture-agreement` | **Giấy phép:** MIT

Soạn thảo Thỏa thuận liên danh (TTLD) chuẩn pháp lý theo mẫu Thông tư 06/2024/TT-BKHĐT, phân chia rõ tỷ lệ % khối lượng công việc, trách nhiệm liên đới, đại diện đứng đầu liên danh và cơ chế bảo lãnh/thanh toán.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi một nhà thầu không đủ năng lực tài chính, hợp đồng tương tự hoặc chứng chỉ chuyên ngành nên cần liên danh với đối tác để tham gia đấu thầu.
- Khi các thành viên liên danh cần phân định rạch ròi phạm vi công việc, tỷ lệ % giá trị đảm nhận và trách nhiệm phạt vi phạm hợp đồng.
- Khi nộp E-HSDT liên danh trên Hệ thống mạng đấu thầu quốc gia (yêu cầu ký số điện tử của tất cả thành viên).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `reb-bidding-joint-venture-agreement` để thực hiện: Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Đấu thầu số 22/2023/QH15 và Nghị định 24/2024/NĐ-CP.
- Thông tư 06/2024/TT-BKHĐT (Mẫu Thỏa thuận liên danh và quy tắc đánh giá năng lực của nhà thầu liên danh).
- Bộ luật Dân sự 2015 về nghĩa vụ liên đới của các thành viên trong liên danh.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin các thành viên liên danh** | Tên doanh nghiệp, mã số thuế, địa chỉ, người đại diện theo pháp luật của Thành viên đứng đầu liên danh và các thành viên khác. |
| **Phạm vi công việc và tỷ lệ % đảm nhận** | Bảng phân chia cụ thể từng hạng mục công việc (xây lắp, cung cấp thiết bị, lắp đặt MEP) và tỷ lệ % giá trị tương ứng của mỗi thành viên. |
| **Thỏa thuận bảo lãnh và tài chính** | Cách thức phát hành Bảo đảm dự thầu (từng thành viên tự nộp theo tỷ lệ hay Thành viên đứng đầu nộp chung 100%) và tài khoản nhận thanh toán. |
| **Điều khoản xử lý vi phạm nội bộ** | Cơ chế xử lý nếu một thành viên rút lui, chậm tiến độ hoặc bị Chủ đầu tư phạt vi phạm hợp đồng. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin các thành viên liên danh": "<Tên doanh nghiệp, mã số thuế, địa chỉ, người đại>",
  "Phạm vi công việc và tỷ lệ % đảm nhận": "<Bảng phân chia cụ thể từng hạng mục công việc (x>",
  "Thỏa thuận bảo lãnh và tài chính": "<Cách thức phát hành Bảo đảm dự thầu (từng thành >",
  "Điều khoản xử lý vi phạm nội bộ": "<Cơ chế xử lý nếu một thành viên rút lui, chậm ti>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra điều kiện cộng gộp năng lực của liên danh
  - Áp dụng quy tắc: Doanh thu, giá trị tài sản ròng và tổng giá trị hợp đồng tương tự được xét theo tỷ lệ % công việc mà từng thành viên đảm nhận trong liên danh.
  - Đảm bảo từng thành viên đều phải tự đáp ứng tư cách hợp lệ và có năng lực tương xứng với phần việc mình đảm nhận.

### Bước 2: Phân chia phạm vi công việc và chỉ định Thành viên đứng đầu liên danh
  - Lập bảng phân chia công việc chi tiết khớp với các hạng mục trong E-HSMT, tổng tỷ lệ % phải bằng đúng 100%.
  - Quy định rõ thẩm quyền của Thành viên đứng đầu liên danh (đại diện ký đơn dự thầu điện tử, giao dịch với Bên mời thầu, điều phối chung) nhưng không làm mất trách nhiệm liên đới.

### Bước 3: Quy định cơ chế Bảo đảm dự thầu, Bảo lãnh thực hiện hợp đồng và Thanh toán
  - Lựa chọn phương án phát hành Bảo lãnh dự thầu hợp lệ (nếu nộp chung 1 bảo lãnh thì tên người được bảo lãnh phải ghi đầy đủ tên liên danh; nếu nộp riêng thì tổng giá trị phải >= mức yêu cầu).
  - Quy định Chủ đầu tư thanh toán trực tiếp vào tài khoản của từng thành viên tương ứng với khối lượng thành viên đó thực hiện (khuyến nghị) hoặc qua tài khoản liên danh.

### Bước 4: Bổ sung điều khoản cam kết trách nhiệm chung và riêng (Joint & Several Liability)
  - Ghi rõ tất cả thành viên chịu trách nhiệm chung và riêng đối với Chủ đầu tư trong suốt quá trình dự thầu và thực hiện hợp đồng.
  - Trong nội bộ liên danh: thành viên nào gây ra chậm tiến độ hoặc sai sót chất lượng phải tự gánh chịu toàn bộ tiền phạt và bồi thường cho thành viên còn lại.

### Bước 5: Thực hiện ký kết điện tử và đồng bộ dữ liệu trên Hệ thống
  - Trên muasamcong.mpi.gov.vn, Thành viên đứng đầu khởi tạo Thỏa thuận liên danh điện tử và gửi yêu cầu xác nhận.
  - Tất cả thành viên liên danh bắt buộc phải đăng nhập bằng tài khoản của mình và dùng USB Token ký số xác nhận TTLD trước khi Thành viên đứng đầu nộp E-HSDT.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc đánh giá năng lực liên danh: Năng lực của mỗi thành viên phải đáp ứng yêu cầu tương ứng với phần công việc mà thành viên đó đảm nhận theo tỷ lệ % ghi trong TTLD.
- Thỏa thuận liên danh điện tử chỉ có hiệu lực khi có chữ ký số xác nhận của ĐỦ TẤT CẢ các thành viên tham gia liên danh trên Hệ thống mạng đấu thầu quốc gia.
- Các thành viên liên danh không được phép đồng thời tham gia một liên danh khác hoặc đứng tên độc lập dự thầu trong cùng một gói thầu.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Phân chia tỷ lệ % công việc trong TTLD không khớp với năng lực thực tế (ví dụ: thành viên A chỉ có chứng chỉ hạng III nhưng nhận phần việc đòi hỏi hạng II, hoặc doanh thu không đủ tương ứng tỷ lệ %).
- [!] Bảo lãnh dự thầu của liên danh chỉ ghi tên Thành viên đứng đầu mà không ghi tên các thành viên khác (khi nộp 1 bảo lãnh chung), dẫn đến bảo lãnh bị coi là không hợp lệ.
- [!] Quên bước các thành viên phụ đăng nhập vào hệ thống để ký xác nhận TTLD trước giờ đóng thầu.

### Checklist đầu ra bắt buộc
- [ ] Dự thảo Thỏa thuận liên danh chuẩn mẫu Thông tư 06/2024/TT-BKHĐT.
- [ ] Thỏa thuận nội bộ liên danh (Consortium Internal Agreement) quy định chi tiết thanh toán, thuế và phân chia rủi ro.
- [ ] Bảng kiểm phân bổ năng lực, doanh thu và hợp đồng tương tự theo tỷ lệ % từng thành viên.
- [ ] Hướng dẫn quy trình ký số liên danh đa bên trên muasamcong.mpi.gov.vn.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/reb-bidding-joint-venture-agreement.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\reb-bidding-joint-venture-agreement` (Windows) hoặc `~/.gemini/config/plugins/reb-bidding-joint-venture-agreement` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/reb-bidding-joint-venture-agreement/` vào `.agents/skills/reb-bidding-joint-venture-agreement` hoặc `.claude/skills/reb-bidding-joint-venture-agreement`.

### Cấu trúc tệp trong Repository
```text
reb-bidding-joint-venture-agreement/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/reb-bidding-joint-venture-agreement/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
