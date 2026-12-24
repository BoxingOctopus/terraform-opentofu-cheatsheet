# check: plan, tofu only
# show
variable "with_dome" { default = false }

resource "terraform_data" "dome" {
  lifecycle {
    enabled = var.with_dome
  }
}

output "dome_id" { # no [0] needed
  value = terraform_data.dome != null ? terraform_data.dome.id : "no dome"
}
# end
