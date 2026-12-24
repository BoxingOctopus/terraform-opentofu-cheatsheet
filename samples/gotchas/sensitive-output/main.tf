# check: fails
# show
variable "token" {
  sensitive = true
  default   = "abc"
}

output "token" {
  value = var.token
}
# end
