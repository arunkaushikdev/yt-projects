# Prints who signed a file, and if Windows trusts it
param([string]$File)
$sig = Get-AuthenticodeSignature $File
"Status:  $($sig.Status)"
"Signer:  $($sig.SignerCertificate.Subject)"
