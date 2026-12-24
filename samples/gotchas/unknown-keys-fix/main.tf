# check: plan
# show
resource "random_pet" "rover" {}

resource "terraform_data" "wheel" {
  for_each = { main = random_pet.rover.id } # known key, unknown value
  input    = each.value
}
# end
