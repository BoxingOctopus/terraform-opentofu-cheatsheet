# check: plan
# show
locals {
  days_left = 9
}

check "supplies" {
  assert {
    condition     = local.days_left > 14
    error_message = "Only ${local.days_left} days of potatoes left."
  }
}
# end
