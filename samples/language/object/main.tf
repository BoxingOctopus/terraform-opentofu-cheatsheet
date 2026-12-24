# check: apply
# show
variable "habitat" {
  type = object({
    name     = string
    crew     = optional(number, 2)
    modules  = optional(list(string), [])
    greenery = optional(bool) # null when left out
  })

  default = {
    name = "Ares"
    crew = 6
  }
}

output "habitat" {
  value = var.habitat
}
# end
