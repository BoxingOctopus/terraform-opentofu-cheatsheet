# check: plan
# show
resource "terraform_data" "chicken" {}

resource "terraform_data" "egg" {}

resource "terraform_data" "farm" { # a third resource joins them
  input = [terraform_data.chicken.id, terraform_data.egg.id]
}
# end
