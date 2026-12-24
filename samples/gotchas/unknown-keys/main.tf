# check: fails
# show
resource "random_pet" "rover" {}

resource "terraform_data" "wheel" {
  for_each = toset([random_pet.rover.id])
}
# end
