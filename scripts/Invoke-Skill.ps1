<#
.SYNOPSIS
PowerShell runner for standalone skill repository reb-bidding-joint-venture-agreement.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/reb-bidding-joint-venture-agreement'
)

$ErrorActionPreference = 'Stop'
$SkillId = '342'
$SkillSlug = 'reb-bidding-joint-venture-agreement'
$RepoUrl = 'https://github.com/vbc-official/reb-bidding-joint-venture-agreement.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin các thành viên liên danh'; Detail = 'Tên doanh nghiệp, mã số thuế, địa chỉ, người đại diện theo pháp luật của Thành viên đứng đầu liên danh và các thành viên khác.' },
    @{ Field = 'Phạm vi công việc và tỷ lệ % đảm nhận'; Detail = 'Bảng phân chia cụ thể từng hạng mục công việc (xây lắp, cung cấp thiết bị, lắp đặt MEP) và tỷ lệ % giá trị tương ứng của mỗi thành viên.' },
    @{ Field = 'Thỏa thuận bảo lãnh và tài chính'; Detail = 'Cách thức phát hành Bảo đảm dự thầu (từng thành viên tự nộp theo tỷ lệ hay Thành viên đứng đầu nộp chung 100%) và tài khoản nhận thanh toán.' },
    @{ Field = 'Điều khoản xử lý vi phạm nội bộ'; Detail = 'Cơ chế xử lý nếu một thành viên rút lui, chậm tiến độ hoặc bị Chủ đầu tư phạt vi phạm hợp đồng.' }
)
$Checklist = @(
    'Dự thảo Thỏa thuận liên danh chuẩn mẫu Thông tư 06/2024/TT-BKHĐT.',
    'Thỏa thuận nội bộ liên danh (Consortium Internal Agreement) quy định chi tiết thanh toán, thuế và phân chia rủi ro.',
    'Bảng kiểm phân bổ năng lực, doanh thu và hợp đồng tương tự theo tỷ lệ % từng thành viên.',
    'Hướng dẫn quy trình ký số liên danh đa bên trên muasamcong.mpi.gov.vn.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Thỏa thuận liên danh tham gia đấu thầu đúng Luật Đấu thầu'
            Category = 'Bất động sản, Xây dựng & Đấu thầu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
