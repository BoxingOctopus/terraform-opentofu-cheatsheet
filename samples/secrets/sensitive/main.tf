# check: plan
# show
variable "api_key" {
  type      = string
  sensitive = true
  default   = "hunter2"
}

resource "terraform_data" "app" {
  input = var.api_key
}
# end
