# check: apply
# show
locals {
  networks = {
    red  = ["dust", "rock"]
    blue = ["ice"]
  }

  # One flat list, then a map with a unique key for for_each
  pairs = flatten([
    for net, subnets in local.networks : [
      for s in subnets : { net = net, subnet = s }
    ]
  ])
}

output "subnets" {
  value = { for p in local.pairs : "${p.net}-${p.subnet}" => p.net }
}
# end
