# check: fails
# show
variable "env" {
  type    = string
  default = "porduction"

  validation {
    condition     = contains(["dev", "production"], var.env)
    error_message = "env must be dev or production."
  }
}
# end
