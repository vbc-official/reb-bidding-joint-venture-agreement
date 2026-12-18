import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
