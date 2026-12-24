# check: fails
# show
resource "terraform_data" "dome" {
  count = 0
}

output "dome" {
  value = terraform_data.dome[0].id
}
# end
