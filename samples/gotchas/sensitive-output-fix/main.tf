# check: apply
# show
variable "token" {
  sensitive = true
  default   = "abc"
}

output "token" {
  value     = var.token
  sensitive = true
}
# end
