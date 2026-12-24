# check: validate
# show
provider "aws" {
  region = "ca-central-1"

  default_tags {
    tags = { project = "terraform-mars" }
  }
}
# end
