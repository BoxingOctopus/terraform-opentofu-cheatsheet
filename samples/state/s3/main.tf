# check: validate
# show
terraform {
  backend "s3" {
    bucket       = "mars-state"
    key          = "network/terraform.tfstate"
    region       = "ca-central-1"
    encrypt      = true
    use_lockfile = true # locks with a file in the bucket
  }
}
# end
