# check: apply
# show
resource "terraform_data" "pod" {
  count = 3
  input = "pod-${count.index}"
}

output "all" {
  value = terraform_data.pod[*].output
}
# end
