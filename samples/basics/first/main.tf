# check: apply
# show
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.9"
    }
  }
}

variable "planet" {
  type    = string
  default = "Mars"
}

resource "local_file" "log" {
  filename = "${path.module}/log.txt"
  content  = "Day 1 on ${var.planet}: dusty."
}

output "wrote" {
  value = local_file.log.filename
}
# end
