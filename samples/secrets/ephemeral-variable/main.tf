# check: validate
# show
variable "session_token" {
  type      = string
  ephemeral = true # usable, never saved
}

provider "aws" {
  region = "ca-central-1"
  token  = var.session_token
}
# end
