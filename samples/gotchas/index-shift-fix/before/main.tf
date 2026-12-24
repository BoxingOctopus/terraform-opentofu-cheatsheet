variable "crew" { default = ["ada", "lin", "sam"] }

resource "terraform_data" "bunk" {
  for_each         = toset(var.crew)
  triggers_replace = each.key
}
