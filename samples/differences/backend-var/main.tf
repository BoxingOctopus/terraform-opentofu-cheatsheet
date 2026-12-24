# check: plan, tofu only
# show
variable "env" { default = "dev" }

terraform {
  backend "local" {
    path = "${var.env}.tfstate"
  }
}
# end
