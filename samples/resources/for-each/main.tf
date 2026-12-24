# check: validate
# show
resource "aws_iam_user" "crew" {
  for_each = toset(["ada", "lin", "sam"])
  name     = each.key
}

resource "aws_s3_bucket" "lab" {
  for_each = {
    soil = "ca-central-1"
    ice  = "eu-west-1"
  }
  bucket = "mars-${each.key}"
  region = each.value
}

output "ada" {
  value = aws_iam_user.crew["ada"].arn
}
# end
