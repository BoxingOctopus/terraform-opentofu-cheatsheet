# show
terraform {
  required_providers {
    aws = {
      source                = "hashicorp/aws"
      version               = ">= 6.0"
      configuration_aliases = [aws.dr]
    }
  }
}

resource "aws_s3_bucket" "main" {
  bucket_prefix = "soil-"
}

resource "aws_s3_bucket" "copy" {
  provider      = aws.dr
  bucket_prefix = "soil-copy-"
}
# end
