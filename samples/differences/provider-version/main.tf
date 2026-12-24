# check: validate, terraform only
# show
variable "aws_version" {
  type    = string
  default = "~> 6.0"
  const   = true
}

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = var.aws_version
    }
  }
}
# end
