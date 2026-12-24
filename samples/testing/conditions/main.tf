# check: fails
# show
variable "oxygen" { default = 12 }

resource "terraform_data" "habitat" {
  input = var.oxygen

  lifecycle {
    precondition { # before anything is created
      condition     = var.oxygen >= 19
      error_message = "${var.oxygen}% oxygen. Bring a mask."
    }

    postcondition { # after, with self
      condition     = self.output != null
      error_message = "The habitat came out empty."
    }
  }
}
# end
