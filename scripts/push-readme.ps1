<#
Script: push-readme.ps1
Purpose: Commit README.md and push to a remote repository.
Usage examples:
  .\scripts\push-readme.ps1 -RemoteUrl git@github.com:USERNAME/REPO.git -Branch main
  .\scripts\push-readme.ps1 -RemoteUrl https://github.com/USERNAME/REPO.git -Branch main
#>
param(
  [string]$RemoteUrl = "",
  [string]$Branch = "main",
  [string]$Message = "docs: update README with packages and run commands"
)

function Check-GitInstalled {
  if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not in PATH. Install Git from https://git-scm.com/download/win and rerun this script."
    exit 1
  }
}

function Ensure-RepoInitialized {
  if (-not (Test-Path .git)) {
    git init
  }
}

function Ensure-Remote {
  param($url)
  $existing = git remote | Out-String
  if ($existing -match "origin") {
    Write-Host "Remote 'origin' already exists. Updating URL to $url"
    git remote set-url origin $url
  } else {
    git remote add origin $url
  }
}

Check-GitInstalled
Set-Location -Path (Resolve-Path .)

Ensure-RepoInitialized

git add README.md
if (-not (git diff --cached --quiet)) {
  git commit -m "$Message"
} else {
  Write-Host "No changes to commit for README.md"
}

if ($RemoteUrl -ne "") {
  Ensure-Remote -url $RemoteUrl
  git branch -M $Branch
  git push -u origin $Branch
} else {
  Write-Host "No remote URL provided. To push, rerun with -RemoteUrl <repo-url>"
}

Write-Host "Done."