# check: fails
# show
resource "terraform_data" "chicken" {
  input = terraform_data.egg.id
}

resource "terraform_data" "egg" {
  input = terraform_data.chicken.id
}
# end
