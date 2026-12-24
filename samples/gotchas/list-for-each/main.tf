# check: fails
# show
resource "terraform_data" "crew" {
  for_each = ["ada", "lin"]
}
# end
