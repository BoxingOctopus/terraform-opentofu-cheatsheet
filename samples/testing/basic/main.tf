# check: test
# show
variable "site" {
  type = string

  validation {
    condition     = length(var.site) <= 10
    error_message = "Site names stop at 10 characters."
  }
}

resource "terraform_data" "base" {
  input = "${var.site}-base"
}

output "name" {
  value = terraform_data.base.output
}
# end
