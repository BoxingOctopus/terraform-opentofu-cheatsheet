# check: validate
# show
resource "aws_vpc" "colony" {
  for_each   = { red = "10.0.0.0/16", blue = "10.1.0.0/16" }
  cidr_block = each.value
}

# One gateway per VPC, with the same keys
resource "aws_internet_gateway" "colony" {
  for_each = aws_vpc.colony
  vpc_id   = each.value.id
}
# end
