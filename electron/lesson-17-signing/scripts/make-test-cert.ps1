# SELF-SIGNED test certificate. Only this PC trusts it, real users do not.
$cert = New-SelfSignedCertificate -Type CodeSigningCert `
  -Subject "CN=Happy Learning HQ" -CertStoreLocation Cert:\CurrentUser\My `
  -NotAfter (Get-Date).AddYears(1)
$password = ConvertTo-SecureString "demo-only" -AsPlainText -Force
Export-PfxCertificate -Cert $cert -FilePath build\test-cert.pfx `
  -Password $password | Out-Null
Remove-Item "Cert:\CurrentUser\My\$($cert.Thumbprint)"
Write-Host "Wrote build\test-cert.pfx (password: demo-only)"
