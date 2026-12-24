# check: plan, tofu only
# show
variable "env" { default = "prod" }

resource "terraform_data" "db" {
  lifecycle {
    prevent_destroy = var.env == "prod"
  }
}
# end
