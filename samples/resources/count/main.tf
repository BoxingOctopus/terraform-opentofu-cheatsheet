# check: plan
# show
variable "with_dome" { default = true }

resource "terraform_data" "dome" {
  count = var.with_dome ? 1 : 0
}

output "dome_id" {
  value = one(terraform_data.dome[*].id) # null when there's none
}
# end
