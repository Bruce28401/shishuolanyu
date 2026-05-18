param(
  [int]$Top = 50
)

$excludeDirs = @(
  ".git",
  ".next",
  "node_modules",
  "_trash"
)

$mediaExtensions = @(
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
  ".mp4",
  ".webm",
  ".mov"
)

$files = Get-ChildItem -Path (Get-Location) -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object {
    $extension = $_.Extension.ToLowerInvariant()
    if ($mediaExtensions -notcontains $extension) {
      return $false
    }

    foreach ($dir in $excludeDirs) {
      if ($_.FullName -like "*\$dir\*") {
        return $false
      }
    }

    return $true
  }

if (-not $files) {
  Write-Output "No media files found."
  exit 0
}

Write-Output "Largest files"
$files |
  Sort-Object Length -Descending |
  Select-Object -First $Top FullName, @{Name = "SizeKB"; Expression = { [math]::Round($_.Length / 1KB, 2) } }, Extension

Write-Output ""
Write-Output "Extension summary"
$files |
  Group-Object Extension |
  Sort-Object Count -Descending |
  Select-Object Name, Count
