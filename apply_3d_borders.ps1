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

  # 1. Main Pages (vels-blue)
  $c = $c -replace 'border-2 border-vels-blue/50', 'border-2 border-b-4 border-r-4 border-vels-blue/50 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B]'
  $c = $c -replace 'border-2 border-vels-blue/40', 'border-2 border-b-4 border-r-4 border-vels-blue/40 hover:border-vels-gold hover:shadow-[6px_6px_0_0_#F59E0B]'
  $c = $c -replace 'border-2 border-vels-gold/70', 'border-2 border-b-4 border-r-4 border-vels-gold/70 hover:border-vels-blue hover:shadow-[6px_6px_0_0_#0F172A]'

  # 2. Arts Campus (purple)
  $c = $c -replace 'border-2 border-purple-300', 'border-2 border-b-4 border-r-4 border-purple-300 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA]'
  $c = $c -replace 'border-2 border-purple-400', 'border-2 border-b-4 border-r-4 border-purple-400 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA]'
  $c = $c -replace 'border-2 border-purple-200/60', 'border-2 border-b-4 border-r-4 border-purple-300 hover:border-purple-600 hover:shadow-[6px_6px_0_0_#9333EA]'
  $c = $c -replace 'border-2 border-white/20', 'border-2 border-b-4 border-r-4 border-white/20 hover:border-white hover:shadow-[6px_6px_0_0_#ffffff]'

  # 3. Dental Campus (teal)
  $c = $c -replace 'border-2 border-teal-300', 'border-2 border-b-4 border-r-4 border-teal-300 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488]'
  $c = $c -replace 'border-2 border-teal-400', 'border-2 border-b-4 border-r-4 border-teal-400 hover:border-teal-600 hover:shadow-[6px_6px_0_0_#0D9488]'

  # 4. Medical Campus (emerald)
  $c = $c -replace 'border-2 border-emerald-300', 'border-2 border-b-4 border-r-4 border-emerald-300 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669]'
  $c = $c -replace 'border-2 border-emerald-400', 'border-2 border-b-4 border-r-4 border-emerald-400 hover:border-emerald-600 hover:shadow-[6px_6px_0_0_#059669]'

  # 5. Nandanam Campus (amber/slate)
  $c = $c -replace 'border-2 border-slate-400', 'border-2 border-b-4 border-r-4 border-slate-400 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B]'
  $c = $c -replace 'border-2 border-amber-300', 'border-2 border-b-4 border-r-4 border-amber-300 hover:border-amber-500 hover:shadow-[6px_6px_0_0_#F59E0B]'

  # Update the base shadow class to prevent conflict with the custom hard shadow
  $c = $c -replace 'hover:shadow-lg', 'hover:shadow-none'
  $c = $c -replace 'hover:shadow-md', 'hover:shadow-none'
  $c = $c -replace 'hover:shadow-xl', 'hover:shadow-none'
  $c = $c -replace 'hover:shadow-2xl', 'hover:shadow-none'

  Set-Content $p $c -NoNewline
  Write-Host "Done: $p"
}
