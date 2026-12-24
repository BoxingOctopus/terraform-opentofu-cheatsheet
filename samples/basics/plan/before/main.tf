resource "terraform_data" "dome" {
  input = "glass"
}

resource "terraform_data" "airlock" {
  triggers_replace = "v1"
}

resource "terraform_data" "tent" {
  input = "canvas"
}
