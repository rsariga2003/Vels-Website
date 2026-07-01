Set-Location 'D:\Vels\src\app'

$pages = @(
  'arts-campus\page.tsx',
  'dental-campus\page.tsx',
  'medical-campus\page.tsx',
  'nandanam-campus\page.tsx',
  'about\page.tsx',
  'academics\page.tsx',
  'admissions\page.tsx',
  'placements\page.tsx',
  'campus-life\page.tsx',
  'exams\page.tsx',
  'contact\page.tsx'
)

foreach ($p in $pages) {
  $c = Get-Content $p -Raw
  # Dark section course/service cards - add lift
  $c = $c -replace 'transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-lg',
                   'transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between overflow-hidden group shadow-lg'
  # Any box that has hover:shadow-md but no translate
  $c = $c -replace 'hover:shadow-md transition-all\b','hover:-translate-y-1 hover:shadow-lg transition-all duration-300'
  $c = $c -replace 'hover:shadow-md transition-shadow\b','hover:-translate-y-1 hover:shadow-lg transition-all duration-300'
  # Gallery cards - scale already there, add translate
  $c = $c -replace 'group relative rounded-2xl overflow-hidden shadow-sm border (border-slate-\d+|border-white/\d+) hover:shadow-lg transition-all cursor-pointer aspect-\[4/3\]',
                   'group relative rounded-2xl overflow-hidden shadow-sm border-2 border-slate-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer aspect-[4/3]'
  Set-Content $p $c -NoNewline
  Write-Host "Done: $p"
}
