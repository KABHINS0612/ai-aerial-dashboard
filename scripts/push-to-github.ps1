<#
  Push this repo to GitHub with minimal prompts.

  Option A — interactive (one-time in browser):
    gh auth login
    .\scripts\push-to-github.ps1 -RepoName ai-aerial-dashboard -Visibility public

  Option B — automatic (token in environment, no browser):
    Set a Personal Access Token (classic) with "repo" scope as GH_TOKEN or GITHUB_TOKEN,
    then run this script. Do not commit the token or paste it into chat.

  Usage:
    .\scripts\push-to-github.ps1 -RepoName ai-aerial-dashboard -Visibility public
    .\scripts\push-to-github.ps1 -RemoteUrl https://github.com/USER/REPO.git
#>
param(
  [string]$RepoName = "ai-aerial-dashboard",
  [ValidateSet("public", "private")]
  [string]$Visibility = "public",
  [string]$RemoteUrl = ""
)

$ErrorActionPreference = "Stop"
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $repoRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "Git is not in PATH."
  exit 1
}
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Error "GitHub CLI (gh) is not in PATH. Install: winget install GitHub.cli"
  exit 1
}

function Ensure-GhAuth {
  gh auth status 2>&1 | Out-Null
  if ($LASTEXITCODE -eq 0) { return }

  $token = $env:GH_TOKEN
  if ([string]::IsNullOrWhiteSpace($token)) { $token = $env:GITHUB_TOKEN }
  if ([string]::IsNullOrWhiteSpace($token)) {
    Write-Error @"
Not authenticated with GitHub.

Choose one:
  1) Interactive:  gh auth login
  2) Automatic:    set env var GH_TOKEN (or GITHUB_TOKEN) to a PAT with 'repo' scope, then rerun this script.

See: https://github.com/settings/tokens
"@
    exit 1
  }

  $token | gh auth login --hostname github.com --git-protocol https --with-token
  if ($LASTEXITCODE -ne 0) {
    Write-Error "gh auth login --with-token failed."
    exit 1
  }
}

Ensure-GhAuth

if ($RemoteUrl -ne "") {
  git remote get-url origin 2>$null | Out-Null
  if ($LASTEXITCODE -eq 0) {
    git remote set-url origin $RemoteUrl
  } else {
    git remote add origin $RemoteUrl
  }
  git push -u origin main
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Write-Host "Pushed to $RemoteUrl"
  exit 0
}

$visFlag = if ($Visibility -eq "private") { "--private" } else { "--public" }
gh repo create $RepoName $visFlag --source=. --remote=origin --push
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "Done. Open: gh repo view --web"
