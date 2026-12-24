# check: apply
# show
resource "terraform_data" "dome" {
  count = 0
}

output "dome" {
  value = one(terraform_data.dome[*].id)
}
# end
