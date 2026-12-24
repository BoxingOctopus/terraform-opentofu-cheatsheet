# check: apply
# show
module "bases" {
  source   = "./modules/base"
  for_each = { jezero = 6, gale = 2 }

  name = each.key
  crew = each.value
}

output "labels" {
  value = { for k, m in module.bases : k => m.label }
}
# end
