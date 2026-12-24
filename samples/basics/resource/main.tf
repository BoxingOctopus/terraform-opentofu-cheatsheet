# check: validate
# show
resource "aws_s3_bucket" "soil" {
  bucket = "mars-soil-samples"

  tags = {
    team = "geology"
  }
}
# end
