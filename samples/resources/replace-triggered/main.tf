# check: plan
# show
resource "terraform_data" "config" {
  input = "v2"
}

resource "terraform_data" "server" {
  lifecycle {
    replace_triggered_by = [terraform_data.config]
  }
}
# end
