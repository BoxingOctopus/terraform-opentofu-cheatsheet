# check: plan
# show
resource "terraform_data" "dome" {
  input = "steel" # was "glass"
}

resource "terraform_data" "airlock" {
  triggers_replace = "v2" # was "v1"
}

resource "terraform_data" "greenhouse" {
  input = "tomatoes" # new
}

# terraform_data.tent was deleted from the file
# end
