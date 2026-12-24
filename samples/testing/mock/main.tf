# check: test
resource "aws_s3_bucket" "soil" {
  bucket = "mars-soil"
}

output "arn" {
  value = aws_s3_bucket.soil.arn
}
