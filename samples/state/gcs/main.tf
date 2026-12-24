# check: validate
# show
terraform {
  backend "gcs" { # locks by itself
    bucket = "mars-state"
    prefix = "network"
  }
}
# end
