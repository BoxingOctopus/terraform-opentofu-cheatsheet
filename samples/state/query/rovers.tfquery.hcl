# show
list "aws_instance" "rovers" {
  provider = aws

  config {
    filter {
      name   = "tag:team"
      values = ["geology"]
    }
  }
}
# end
