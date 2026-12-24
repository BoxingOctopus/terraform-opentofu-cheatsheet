resource "terraform_data" "config" {
  input = "v1"
}

resource "terraform_data" "server" {
  lifecycle {
    replace_triggered_by = [terraform_data.config]
  }
}
