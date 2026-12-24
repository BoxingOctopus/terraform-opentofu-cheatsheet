# check: plan
# show
locals {
  site = "jezero"
  name = "${local.site}-base"
}

output "name" {
  value       = local.name
  description = "What the base is called"
}
# end
