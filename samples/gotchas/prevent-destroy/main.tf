# check: fails
# show
resource "terraform_data" "db" {
  triggers_replace = "v2" # was "v1", which forces a replacement

  lifecycle {
    prevent_destroy = true
  }
}
# end
