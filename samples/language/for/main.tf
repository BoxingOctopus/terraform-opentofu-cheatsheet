# check: apply
# show
locals {
  crew = {
    ada = { job = "pilot", age = 41 }
    lin = { job = "botanist", age = 35 }
    sam = { job = "pilot", age = 29 }
  }
}

output "names" { # to a list
  value = [for name, c in local.crew : upper(name)]
}

output "ages" { # to a map
  value = { for name, c in local.crew : name => c.age }
}

output "over_30" { # with a filter
  value = [for name, c in local.crew : name if c.age > 30]
}

output "by_job" { # grouped, thanks to the ...
  value = { for name, c in local.crew : c.job => name... }
}
# end
