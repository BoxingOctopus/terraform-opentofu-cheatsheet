# check: validate
# show
data "aws_iam_policy_document" "assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["ec2.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "rover" {
  assume_role_policy = data.aws_iam_policy_document.assume.json
}

resource "aws_iam_role_policy" "rover" {
  role   = aws_iam_role.rover.id # the reference sets the order
  policy = jsonencode({ Version = "2012-10-17", Statement = [] })
}

resource "aws_iam_instance_profile" "rover" {
  role = aws_iam_role.rover.name
}

resource "aws_instance" "rover" {
  ami                  = "ami-0abcd1234example00"
  instance_type        = "t3.micro"
  iam_instance_profile = aws_iam_instance_profile.rover.name

  # Its boot script needs the policy, but nothing here mentions it
  depends_on = [aws_iam_role_policy.rover]
}
# end
