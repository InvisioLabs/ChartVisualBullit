# tools/verify-setup.ps1
$ErrorActionPreference = 'Stop'
$failures = 0

function Assert {
  param([bool]$Cond,[string]$Ok,[string]$Fail)
  if ($Cond) { Write-Host "PASS  $Ok" -ForegroundColor Green }
  else       { Write-Host "FAIL  $Fail" -ForegroundColor Red; $script:failures++ }
}

# 1) pbiviz versie
$pbiv = (& pbiviz --version) 2>$null
Assert ($LASTEXITCODE -eq 0) "pbiviz gevonden: $pbiv" "pbiviz niet gevonden"
if ($null -ne $pbiv) { 
    $pbivString = $pbiv -join " "
    Assert ($pbivString -match '6\.2\.\d+') "pbiviz 6.2.x" "pbiviz niet 6.2.x" 
}

# 2) package.json
$pkg = Get-Content package.json -Raw | ConvertFrom-Json
$deps = @{}
if ($null -ne $pkg.dependencies) {
  ($pkg.dependencies | Get-Member -MemberType NoteProperty | ForEach-Object { $_.Name }) |
    ForEach-Object { $deps[$_] = $pkg.dependencies.$_ }
}
if ($null -ne $pkg.devDependencies) {
  ($pkg.devDependencies | Get-Member -MemberType NoteProperty | ForEach-Object { $_.Name }) |
    ForEach-Object { $deps[$_] = $pkg.devDependencies.$_ }
}

Assert ($deps['powerbi-visuals-api'] -match '^(\^|~)?5\.11\.') "powerbi-visuals-api ^5.11.x" "powerbi-visuals-api niet ^5.11.x"
Assert ($null -ne $deps['react'])        "react aanwezig"        "react ontbreekt"
Assert ($null -ne $deps['react-dom'])    "react-dom aanwezig"    "react-dom ontbreekt"
Assert ($null -ne $deps['@types/react']) "types/react aanwezig"  "types/react ontbreekt"
Assert ($null -ne $deps['@types/react-dom']) "types/react-dom aanwezig" "types/react-dom ontbreekt"

# 3) tsconfig.json
$ts = Get-Content tsconfig.json -Raw | ConvertFrom-Json
Assert ($ts.compilerOptions.jsx -eq 'react') "tsconfig.jsx=react" "tsconfig.jsx niet 'react'"
Assert ($ts.compilerOptions.esModuleInterop -eq $true) "esModuleInterop=true" "esModuleInterop niet true"

# 4) pbiviz.json
$pb = Get-Content pbiviz.json -Raw | ConvertFrom-Json
Assert ($pb.apiVersion -eq '5.11.0') "apiVersion=5.11.0" "apiVersion niet 5.11.0"
Assert ($pb.style.GetType().Name -eq 'String')        "style is string"        "style is geen string"
Assert ($pb.capabilities.GetType().Name -eq 'String') "capabilities is string" "capabilities is geen string"
Assert ($pb.assets.icon.GetType().Name -eq 'String')  "assets.icon is string"  "assets.icon is geen string"

# 5) capabilities.json (rollen en condities)
$cap = Get-Content capabilities.json -Raw | ConvertFrom-Json
$roleNames = @($cap.dataRoles | ForEach-Object { $_.name })
Assert ($roleNames -contains 'category')   "rol 'category'"   "rol 'category' ontbreekt"
Assert ($roleNames -contains 'actual')     "rol 'actual'"     "rol 'actual' ontbreekt"
Assert ($roleNames -contains 'comparison') "rol 'comparison'" "rol 'comparison' ontbreekt"

$cond = $cap.dataViewMappings[0].conditions[0]
Assert ($cond.actual.min -eq 0 -and $cond.actual.max -eq 1) "actual = 0..1" "actual niet 0..1"
Assert ($cond.comparison.min -eq 0 -and $cond.comparison.max -eq 6) "comparison = 0..6" "comparison niet 0..6"
$catMinOk = (($null -eq $cond.category.min) -or ($cond.category.min -eq 0))
$catMaxOk = (($null -eq $cond.category.max) -or ($cond.category.max -eq 1))
Assert ($catMinOk -and $catMaxOk) "category = 0..1" "category niet 0..1"

# 6) Bestanden aanwezig
Assert (Test-Path 'src/components/Landing.tsx') "Landing.tsx aanwezig" "Landing.tsx ontbreekt"
Assert (Test-Path 'style/visual.less')          "style/visual.less aanwezig" "style/visual.less ontbreekt"
Assert (Test-Path 'assets/landing.png')         "assets/landing.png aanwezig" "assets/landing.png ontbreekt"

# 7) .cursorrules (soft lock)
if (Test-Path '.cursorrules') {
  $curs = Get-Content .cursorrules -Raw
  if ($null -ne $curs) {
    $m = [regex]::Match($curs,'# Aggregated from LOCKS/\*\.include\.txt:\s*((?:- .*\r?\n?)*)',[System.Text.RegularExpressions.RegexOptions]::Singleline)
  if ($m.Success) {
    $lines = $m.Groups[1].Value -split "`r?`n" | Where-Object { $_ -like '- *' } | ForEach-Object { $_.Substring(2).Trim() }
    Assert ($lines.Count -gt 0) "cursorrules aggregated gevuld" "cursorrules aggregated leeg"
    Assert ($lines -contains 'capabilities.json') "cursorrules bevat capabilities.json" "cursorrules mist capabilities.json"
    Assert ($lines -contains 'src/components/Landing.tsx') "cursorrules bevat Landing.tsx" "cursorrules mist Landing.tsx"
  } else {
    Assert $false "nvt" ".cursorrules heeft geen 'Aggregated' sectie"
  }
  } else {
    Assert $false "nvt" ".cursorrules is leeg"
  }
} else {
  Write-Host "INFO  .cursorrules ontbreekt (soft lock overslaan)" -ForegroundColor Yellow
}

# Resultaat
if ($failures -gt 0) { Write-Host "`nResultaat: $failures fouten" -ForegroundColor Red; exit 1 }
else { Write-Host "`nResultaat: OK" -ForegroundColor Green; exit 0 }

# pwsh -File tools/verify-setup.ps1