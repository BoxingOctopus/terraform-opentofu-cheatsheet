# check: apply, tofu only
# show
output "in_range" {
  value = cidrcontains("10.0.0.0/8", "10.20.0.5")
}

output "decoded" {
  value = urldecode("olympus%20mons")
}

output "unzipped" {
  value = base64gunzip(base64gzip("dust"))
}
# end
