# Run this after: gh auth login

# Creates repo and pushes portfolio to GitHub

Set-Location $PSScriptRoot

Write-Host "Checking GitHub login..." -ForegroundColor Cyan
gh auth status

if ($LASTEXITCODE -ne 0) {
Write-Host "Please login first: gh auth login" -ForegroundColor Yellow
exit 1
}

Write-Host "Creating initial commit..." -ForegroundColor Cyan

git add .

git commit -m "Initial commit" 2>$null

Write-Host "Preparing repository..." -ForegroundColor Cyan
git branch -M main

$remoteExists = git remote get-url origin 2>$null

if (-not $remoteExists) {
gh repo create hub-ali-portfolio `        --public`
--source=. `        --remote=origin`
--description "Hub Ali Channa - Network Engineer Portfolio (Next.js)"
}

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host ""
Write-Host "Done! Repository:" -ForegroundColor Green
Write-Host "https://github.com/hubalichanna/hub-ali-portfolio" -ForegroundColor Green
