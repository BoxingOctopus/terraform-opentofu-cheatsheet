# check: validate
# show
provider "aws" {
  region = "ca-central-1"
}

provider "aws" {
  alias  = "dr"
  region = "eu-west-1"
}

module "bucket" {
  source = "./modules/bucket"

  providers = {
    aws    = aws
    aws.dr = aws.dr
  }
}
# end
