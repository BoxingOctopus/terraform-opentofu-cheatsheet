# check: apply
# show
locals {
  raw = yamldecode("name: ares\nlimits: {}")
}

output "memory" {
  value = try(local.raw.limits.memory, "512Mi")
}

output "is_number" {
  value = can(tonumber("12 potatoes"))
}
# end
