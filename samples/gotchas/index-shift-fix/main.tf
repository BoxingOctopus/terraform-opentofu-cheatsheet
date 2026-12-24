# check: plan
# show
variable "crew" { default = ["lin", "sam"] } # ada left

resource "terraform_data" "bunk" {
  for_each         = toset(var.crew)
  triggers_replace = each.key
}
# end
