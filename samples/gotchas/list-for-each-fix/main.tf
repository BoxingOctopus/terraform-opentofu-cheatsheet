# check: plan
# show
resource "terraform_data" "crew" {
  for_each = toset(["ada", "lin"])
}
# end
