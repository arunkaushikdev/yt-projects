# Signs a COPY of the exe with the self-signed test certificate
param([string]$File)
$copy = "release\test-signed.exe"
Copy-Item $File $copy -Force
$pfx = [Security.Cryptography.X509Certificates.X509Certificate2]::new(
  "build\test-cert.pfx", "demo-only")
Set-AuthenticodeSignature -FilePath $copy -Certificate $pfx `
  -HashAlgorithm SHA256 | Out-Null
Write-Host "Signed copy: $copy"
