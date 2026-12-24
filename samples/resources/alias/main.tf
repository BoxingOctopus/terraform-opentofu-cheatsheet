# check: validate
# show
provider "aws" {
  region = "ca-central-1"
}

provider "aws" {
  alias  = "backup_account"
  region = "ca-central-1"

  assume_role {
    role_arn = "arn:aws:iam::123456789012:role/backups"
  }
}

resource "aws_s3_bucket" "backups" {
  provider = aws.backup_account
  bucket   = "mars-backups"
}
# end
