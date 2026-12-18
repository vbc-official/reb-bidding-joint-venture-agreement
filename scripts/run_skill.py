#!/usr/bin/env python3
"""Python runner and input validator for reb-bidding-joint-venture-agreement."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "342",
  "slug": "reb-bidding-joint-venture-agreement",
  "title": "Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu",
  "description": "Soạn thảo Thỏa thuận liên danh (TTLD) chuẩn pháp lý theo mẫu Thông tư 06/2024/TT-BKHĐT, phân chia rõ tỷ lệ % khối lượng công việc, trách nhiệm liên đới, đại diện đứng đầu liên danh và cơ chế bảo lãnh/thanh toán.",
  "category": "Bất động sản, Xây dựng & Đấu thầu",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin các thành viên liên danh",
      "detail": "Tên doanh nghiệp, mã số thuế, địa chỉ, người đại diện theo pháp luật của Thành viên đứng đầu liên danh và các thành viên khác."
    },
    {
      "field": "Phạm vi công việc và tỷ lệ % đảm nhận",
      "detail": "Bảng phân chia cụ thể từng hạng mục công việc (xây lắp, cung cấp thiết bị, lắp đặt MEP) và tỷ lệ % giá trị tương ứng của mỗi thành viên."
    },
    {
      "field": "Thỏa thuận bảo lãnh và tài chính",
      "detail": "Cách thức phát hành Bảo đảm dự thầu (từng thành viên tự nộp theo tỷ lệ hay Thành viên đứng đầu nộp chung 100%) và tài khoản nhận thanh toán."
    },
    {
      "field": "Điều khoản xử lý vi phạm nội bộ",
      "detail": "Cơ chế xử lý nếu một thành viên rút lui, chậm tiến độ hoặc bị Chủ đầu tư phạt vi phạm hợp đồng."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện cộng gộp năng lực của liên danh",
      "actions": [
        "Áp dụng quy tắc: Doanh thu, giá trị tài sản ròng và tổng giá trị hợp đồng tương tự được xét theo tỷ lệ % công việc mà từng thành viên đảm nhận trong liên danh.",
        "Đảm bảo từng thành viên đều phải tự đáp ứng tư cách hợp lệ và có năng lực tương xứng với phần việc mình đảm nhận."
      ]
    },
    {
      "stepTitle": "Phân chia phạm vi công việc và chỉ định Thành viên đứng đầu liên danh",
      "actions": [
        "Lập bảng phân chia công việc chi tiết khớp với các hạng mục trong E-HSMT, tổng tỷ lệ % phải bằng đúng 100%.",
        "Quy định rõ thẩm quyền của Thành viên đứng đầu liên danh (đại diện ký đơn dự thầu điện tử, giao dịch với Bên mời thầu, điều phối chung) nhưng không làm mất trách nhiệm liên đới."
      ]
    },
    {
      "stepTitle": "Quy định cơ chế Bảo đảm dự thầu, Bảo lãnh thực hiện hợp đồng và Thanh toán",
      "actions": [
        "Lựa chọn phương án phát hành Bảo lãnh dự thầu hợp lệ (nếu nộp chung 1 bảo lãnh thì tên người được bảo lãnh phải ghi đầy đủ tên liên danh; nếu nộp riêng thì tổng giá trị phải >= mức yêu cầu).",
        "Quy định Chủ đầu tư thanh toán trực tiếp vào tài khoản của từng thành viên tương ứng với khối lượng thành viên đó thực hiện (khuyến nghị) hoặc qua tài khoản liên danh."
      ]
    },
    {
      "stepTitle": "Bổ sung điều khoản cam kết trách nhiệm chung và riêng (Joint & Several Liability)",
      "actions": [
        "Ghi rõ tất cả thành viên chịu trách nhiệm chung và riêng đối với Chủ đầu tư trong suốt quá trình dự thầu và thực hiện hợp đồng.",
        "Trong nội bộ liên danh: thành viên nào gây ra chậm tiến độ hoặc sai sót chất lượng phải tự gánh chịu toàn bộ tiền phạt và bồi thường cho thành viên còn lại."
      ]
    },
    {
      "stepTitle": "Thực hiện ký kết điện tử và đồng bộ dữ liệu trên Hệ thống",
      "actions": [
        "Trên muasamcong.mpi.gov.vn, Thành viên đứng đầu khởi tạo Thỏa thuận liên danh điện tử và gửi yêu cầu xác nhận.",
        "Tất cả thành viên liên danh bắt buộc phải đăng nhập bằng tài khoản của mình và dùng USB Token ký số xác nhận TTLD trước khi Thành viên đứng đầu nộp E-HSDT."
      ]
    }
  ],
  "rules": [
    "Quy tắc đánh giá năng lực liên danh: Năng lực của mỗi thành viên phải đáp ứng yêu cầu tương ứng với phần công việc mà thành viên đó đảm nhận theo tỷ lệ % ghi trong TTLD.",
    "Thỏa thuận liên danh điện tử chỉ có hiệu lực khi có chữ ký số xác nhận của ĐỦ TẤT CẢ các thành viên tham gia liên danh trên Hệ thống mạng đấu thầu quốc gia.",
    "Các thành viên liên danh không được phép đồng thời tham gia một liên danh khác hoặc đứng tên độc lập dự thầu trong cùng một gói thầu."
  ],
  "pitfalls": [
    "Phân chia tỷ lệ % công việc trong TTLD không khớp với năng lực thực tế (ví dụ: thành viên A chỉ có chứng chỉ hạng III nhưng nhận phần việc đòi hỏi hạng II, hoặc doanh thu không đủ tương ứng tỷ lệ %).",
    "Bảo lãnh dự thầu của liên danh chỉ ghi tên Thành viên đứng đầu mà không ghi tên các thành viên khác (khi nộp 1 bảo lãnh chung), dẫn đến bảo lãnh bị coi là không hợp lệ.",
    "Quên bước các thành viên phụ đăng nhập vào hệ thống để ký xác nhận TTLD trước giờ đóng thầu."
  ],
  "checklist": [
    "Dự thảo Thỏa thuận liên danh chuẩn mẫu Thông tư 06/2024/TT-BKHĐT.",
    "Thỏa thuận nội bộ liên danh (Consortium Internal Agreement) quy định chi tiết thanh toán, thuế và phân chia rủi ro.",
    "Bảng kiểm phân bổ năng lực, doanh thu và hợp đồng tương tự theo tỷ lệ % từng thành viên.",
    "Hướng dẫn quy trình ký số liên danh đa bên trên muasamcong.mpi.gov.vn."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
