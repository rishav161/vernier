<#
.SYNOPSIS
    Install or uninstall the Vernier UI Engineering Skill on Windows.
.PARAMETER Target
    Agent target: agents (universal), antigravity, claude, cursor, codex, gemini, or custom.
.PARAMETER Scope
    Installation scope: global (user home) or project (current working directory).
.PARAMETER CustomPath
    Explicit destination directory when -Target custom is used.
.PARAMETER Uninstall
    Remove the installed vernier skill directory from the selected target.
.PARAMETER DryRun
    Print actions without copying or deleting files.
#>
[CmdletBinding()]
param(
    [ValidateSet("agents", "antigravity", "claude", "cursor", "codex", "gemini", "custom")]
    [string]$Target = "agents",

    [ValidateSet("global", "project")]
    [string]$Scope = "global",

    [string]$CustomPath = "",
    [switch]$Uninstall,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path

function Get-BaseSkillsDir {
    $homeDir = $env:USERPROFILE
    if ($Target -eq "custom") {
        if ([string]::IsNullOrWhiteSpace($CustomPath)) {
            throw "Please provide -CustomPath when using -Target custom."
        }
        return $CustomPath
    }

    if ($Scope -eq "project") {
        $cwd = (Get-Location).Path
        switch ($Target) {
            "agents"      { return Join-Path $cwd ".agents\skills" }
            "antigravity" { return Join-Path $cwd ".agents\skills" }
            "claude"      { return Join-Path $cwd ".claude\skills" }
            "cursor"      { return Join-Path $cwd ".cursor\skills" }
            "codex"       { return Join-Path $cwd ".agents\skills" }
            "gemini"      { return Join-Path $cwd ".gemini\skills" }
        }
    } else {
        switch ($Target) {
            "agents"      { return Join-Path $homeDir ".agents\skills" }
            "antigravity" { return Join-Path $homeDir ".gemini\antigravity\skills" }
            "claude"      { return Join-Path $homeDir ".claude\skills" }
            "cursor"      { return Join-Path $homeDir ".cursor\skills" }
            "codex"       { return Join-Path $homeDir ".codex\skills" }
            "gemini"      { return Join-Path $homeDir ".gemini\skills" }
        }
    }
}

$BaseDir = Get-BaseSkillsDir
$DestDir = Join-Path $BaseDir "vernier"

if ($Uninstall) {
    if (Test-Path $DestDir) {
        if ($DryRun) {
            Write-Host "[DryRun] Would remove: $DestDir"
        } else {
            Remove-Item -Recurse -Force $DestDir
            Write-Host "Uninstalled Vernier from: $DestDir"
        }
    } else {
        Write-Host "Vernier is not installed at: $DestDir"
    }
    exit 0
}

$ItemsToCopy = @("SKILL.md", "README.md", "LICENSE", "references", "components", "examples", "assets", "scripts")

if ($DryRun) {
    Write-Host "[DryRun] Would create: $DestDir"
    foreach ($item in $ItemsToCopy) {
        Write-Host "[DryRun] Would copy $item -> $DestDir\$item"
    }
    exit 0
}

New-Item -ItemType Directory -Force -Path $DestDir | Out-Null
foreach ($item in $ItemsToCopy) {
    $src = Join-Path $RepoRoot $item
    if (Test-Path $src) {
        Copy-Item -Path $src -Destination $DestDir -Recurse -Force
    }
}

Write-Host "Vernier installed successfully to: $DestDir"
Write-Host "Invoke with /vernier (where supported) or ask your agent to build/review a UI."
