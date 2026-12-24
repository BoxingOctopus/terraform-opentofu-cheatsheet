# check: apply
# show
locals {
  crew = [
    { name = "ada", job = "pilot" },
    { name = "sam", job = "pilot" },
  ]
  by_job = { for c in local.crew : c.job => c.name... }
}

output "by_job" {
  value = local.by_job
}
# end
