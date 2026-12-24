# show
resource "terraform_data" "base" {
  input = "${var.name}: ${var.crew} people"
}
# end
