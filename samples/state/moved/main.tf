# check: plan
# show
moved {
  from = terraform_data.a
  to   = terraform_data.dome
}

resource "terraform_data" "dome" {
  input = "dome"
}
# end
