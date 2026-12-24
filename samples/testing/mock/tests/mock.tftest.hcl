# show
mock_provider "aws" { # no account, no credentials
  mock_resource "aws_s3_bucket" {
    defaults = {
      arn = "arn:aws:s3:::fake"
    }
  }
}

run "exposes_the_arn" {
  assert {
    condition     = output.arn == "arn:aws:s3:::fake"
    error_message = "The output isn't the bucket's ARN."
  }
}
# end
