variable "crew" { default = ["ada", "lin", "sam"] }

resource "terraform_data" "bunk" {
  count            = length(var.crew)
  triggers_replace = var.crew[count.index]
}
