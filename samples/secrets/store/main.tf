# check: validate, terraform only
# show
variable "token" {
  type      = string
  ephemeral = true
}

resource "terraform_data" "bootstrap" {
  store {
    input   = var.token
    version = 1
  }
}
# end
