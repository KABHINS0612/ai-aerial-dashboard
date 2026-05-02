<#
  After one-time: gh auth login
  Creates a new GitHub repo (if needed), sets origin, pushes main.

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

$auth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
  Write-Host "Not logged in. Run this once in this folder, then rerun this script:"
  Write-Host "  gh auth login"
  exit 1
}

if ($RemoteUrl -ne "") {
  $hasOrigin = git remote get-url origin 2>$null
  if ($LASTEXITCODE -eq 0) {
    git remote set-url origin $RemoteUrl
  } else {
    git remote add origin $RemoteUrl
  }
  git push -u origin main
  Write-Host "Pushed to $RemoteUrl"
  exit 0
}

# Create repo on GitHub and push (name must be free on your account)
$visFlag = if ($Visibility -eq "private") { "--private" } else { "--public" }
gh repo create $RepoName $visFlag --source=. --remote=origin --push
Write-Host "Done. Check: gh repo view --web"
