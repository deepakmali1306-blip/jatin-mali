<#
  Prepares portfolio videos for the web (needs ffmpeg).

  For every entry in $Videos it writes to public/media/work/:
    <slug>.mp4          web video (H.264, 720p, 30 fps, fast start)
    <slug>.jpg          9:16 card thumbnail (540x960)
    <slug>-preview.mp4  4 s silent 9:16 clip that plays when hovering a card
    <slug>-poster.jpg   16:9 player poster (landscape videos only)

  To add a video: drop the original next to this project (or set $SourceDir),
  add a line below, run   powershell -File tools/prepare-videos.ps1
  then add the matching entry to `videos` in src/data/site.ts.
  Only one video:         powershell -File tools/prepare-videos.ps1 -Only my-slug

  Fields:
    file    original file name
    slug    output name (lowercase-with-dashes)
    at      second used for the thumbnail and where the hover preview starts
    rotate  'left' / 'right' if the original is stored sideways
    crop    ffmpeg crop to remove black bars (after rotating), or ''
    focus   0..1 horizontal position of the 9:16 crop for landscape videos (0.5 = centre)
    copy    $true if the original is already a web-ready 720p H.264 MP4: it is kept
            as is (no quality loss), only made to start playing faster
#>
param(
  [string]$SourceDir = (Join-Path $PSScriptRoot '..'),
  [string[]]$Only = @(),
  [switch]$Force
)

$Videos = @(
  @{ file = 'IMG_0742.MP4'; slug = 'jewellery-shoot';      at = 14.6; rotate = '';     crop = '';                 focus = 0.5 }
  @{ file = 'new video.MP4'; slug = 'sufi-bollywood-live'; at = 6;    rotate = '';     crop = '';                 focus = 0.5; copy = $true }
  @{ file = 'IMG_5286.MP4'; slug = 'udaipur-architecture'; at = 8.4;  rotate = 'left'; crop = '';                 focus = 0.5 }
  @{ file = 'IMG_3147.MOV'; slug = 'bridal-lehenga-shoot'; at = 8.9;  rotate = '';     crop = '';                 focus = 0.5 }
  @{ file = 'IMG_1995.MOV'; slug = 'jungle-theme-birthday'; at = 29.8; rotate = '';    crop = '';                 focus = 0.5 }
  @{ file = 'IMG_5287.MP4'; slug = 'city-palace';          at = 2;    rotate = 'left'; crop = '2560:1168:0:136';  focus = 0.5 }
  @{ file = 'IMG_8096.MOV'; slug = 'bollywood-night';      at = 2.7;  rotate = '';     crop = '';                 focus = 0.5 }
  @{ file = 'IMG_2937.MP4'; slug = 'gangaur-festival';     at = 3;    rotate = 'left'; crop = '';                 focus = 0.6 }
)

$ErrorActionPreference = 'Stop'
$out = Join-Path $PSScriptRoot '..\public\media\work'
New-Item -ItemType Directory -Force $out | Out-Null

foreach ($v in $Videos) {
  if ($Only.Count -and $Only -notcontains $v.slug) { continue }
  $src = Join-Path $SourceDir $v.file
  if (-not (Test-Path $src)) { Write-Warning "Missing: $src"; continue }

  # Upright + without black bars
  $base = @()
  if ($v.rotate -eq 'left') { $base += 'transpose=2' }
  if ($v.rotate -eq 'right') { $base += 'transpose=1' }
  if ($v.crop) { $base += "crop=$($v.crop)" }
  $pre = if ($base.Count) { ($base -join ',') + ',' } else { '' }

  # 9:16 window (no-op for vertical videos)
  $card = "crop='min(iw,ih*9/16)':ih:'(iw-min(iw,ih*9/16))*$($v.focus)':0"

  $mp4 = Join-Path $out "$($v.slug).mp4"
  if ($v.copy -and ($Force -or -not (Test-Path $mp4))) {
    Write-Host "Copying $($v.file) -> $($v.slug).mp4"
    ffmpeg -v error -y -i $src -map 0:v:0 -map 0:a:0? -c copy -movflags +faststart $mp4
  }
  elseif ($Force -or -not (Test-Path $mp4)) {
    Write-Host "Encoding $($v.file) -> $($v.slug).mp4"
    # Long side max 1280 px, never upscaled
    $scale = "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))':flags=lanczos"
    ffmpeg -v error -stats -y -i $src -vf "${pre}fps=30,$scale,format=yuv420p" `
      -c:v libx264 -preset slow -crf 23 -maxrate 3M -bufsize 6M -profile:v high `
      -c:a aac -b:a 128k -ac 2 -movflags +faststart $mp4
  }

  ffmpeg -v error -y -ss $v.at -i $src -frames:v 1 -vf "${pre}$card,scale=540:960:flags=lanczos" -q:v 3 (Join-Path $out "$($v.slug).jpg")

  ffmpeg -v error -y -ss $v.at -t 4 -i $src -an -vf "${pre}$card,fps=30,scale=360:640:flags=lanczos,format=yuv420p" `
    -c:v libx264 -preset slow -crf 28 -profile:v main -movflags +faststart (Join-Path $out "$($v.slug)-preview.mp4")

  if ($v.rotate) {
    ffmpeg -v error -y -ss $v.at -i $src -frames:v 1 -vf "${pre}scale='min(1280,iw)':-2:flags=lanczos" -q:v 3 (Join-Path $out "$($v.slug)-poster.jpg")
  }
}

Get-ChildItem $out | Sort-Object Name | Format-Table Name, @{ n = 'KB'; e = { [math]::Round($_.Length / 1KB) } } -AutoSize
