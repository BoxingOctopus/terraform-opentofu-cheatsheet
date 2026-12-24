# check: validate
# show
locals {
  buckets = { soil = "mars-soil-2021", ice = "mars-ice-2023" }
}

import {
  for_each = local.buckets
  to       = aws_s3_bucket.lab[each.key]
  id       = each.value
}

resource "aws_s3_bucket" "lab" {
  for_each = local.buckets
  bucket   = each.value
}
# end
