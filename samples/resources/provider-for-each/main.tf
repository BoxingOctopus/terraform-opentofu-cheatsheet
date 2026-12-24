# check: validate, tofu only
# show
variable "accounts" {
  type    = map(string)
  default = { red = "111111111111", blue = "222222222222" }
}

provider "aws" {
  alias    = "by_account"
  for_each = var.accounts
  region   = "ca-central-1"

  assume_role {
    role_arn = "arn:aws:iam::${each.value}:role/deploy"
  }
}

resource "aws_s3_bucket" "logs" {
  for_each = { for k, v in var.accounts : k => v if k != "retired" }
  provider = aws.by_account[each.key]
  bucket   = "mars-logs-${each.key}"
}
# end
