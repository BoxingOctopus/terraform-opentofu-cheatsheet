# check: apply
# show
variable "env" { default = "prod" }
variable "size" { default = null }

locals {
  fallback = var.env == "prod" ? "m7g.large" : "t4g.micro"
}

output "instance_type" {
  value = coalesce(var.size, local.fallback)
}
# end
