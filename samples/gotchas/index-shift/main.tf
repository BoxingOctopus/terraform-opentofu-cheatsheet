# check: plan
# show
variable "crew" { default = ["lin", "sam"] } # ada left

resource "terraform_data" "bunk" {
  count            = length(var.crew)
  triggers_replace = var.crew[count.index]
}
# end
