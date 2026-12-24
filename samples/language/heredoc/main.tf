# check: apply
# show
locals {
  crew = { ada = "pilot", lin = "botanist" }
}

output "roster" {
  value = <<-EOT
    Crew of ${length(local.crew)}:
    ${join("\n", [for name, job in local.crew : "- ${title(name)}, ${job}"])}
  EOT
}
# end
