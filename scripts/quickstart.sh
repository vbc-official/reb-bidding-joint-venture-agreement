#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="342"
SKILL_SLUG="reb-bidding-joint-venture-agreement"
REPO_URL="https://github.com/vbc-official/reb-bidding-joint-venture-agreement.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin các thành viên liên danh" "Tên doanh nghiệp, mã số thuế, địa chỉ, người đại diện theo pháp luật của Thành viên đứng đầu liên danh và các thành viên khác."
  printf '  - %s: %s\n' "Phạm vi công việc và tỷ lệ % đảm nhận" "Bảng phân chia cụ thể từng hạng mục công việc (xây lắp, cung cấp thiết bị, lắp đặt MEP) và tỷ lệ % giá trị tương ứng của mỗi thành viên."
  printf '  - %s: %s\n' "Thỏa thuận bảo lãnh và tài chính" "Cách thức phát hành Bảo đảm dự thầu (từng thành viên tự nộp theo tỷ lệ hay Thành viên đứng đầu nộp chung 100%) và tài khoản nhận thanh toán."
  printf '  - %s: %s\n' "Điều khoản xử lý vi phạm nội bộ" "Cơ chế xử lý nếu một thành viên rút lui, chậm tiến độ hoặc bị Chủ đầu tư phạt vi phạm hợp đồng."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Dự thảo Thỏa thuận liên danh chuẩn mẫu Thông tư 06/2024/TT-BKHĐT."
  printf '%s\n' "2. [ ] Thỏa thuận nội bộ liên danh (Consortium Internal Agreement) quy định chi tiết thanh toán, thuế và phân chia rủi ro."
  printf '%s\n' "3. [ ] Bảng kiểm phân bổ năng lực, doanh thu và hợp đồng tương tự theo tỷ lệ % từng thành viên."
  printf '%s\n' "4. [ ] Hướng dẫn quy trình ký số liên danh đa bên trên muasamcong.mpi.gov.vn."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
