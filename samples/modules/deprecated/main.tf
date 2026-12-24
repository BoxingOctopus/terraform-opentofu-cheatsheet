# check: validate
# show
variable "colour" {
  type       = string
  default    = null
  deprecated = "Use paint instead."
}

variable "paint" {
  type    = string
  default = "red"
}
# end
