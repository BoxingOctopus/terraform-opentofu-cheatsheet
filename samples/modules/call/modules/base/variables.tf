# show
variable "name" {
  type        = string
  description = "The landing site"
}

variable "crew" {
  type     = number
  default  = 2
  nullable = false # null means "use the default"
}
# end
