# check: validate
# show
resource "aws_launch_template" "rover" {
  name_prefix   = "rover-" # a fixed name would clash with the old one
  instance_type = "t3.micro"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_autoscaling_group" "rovers" {
  min_size         = 1
  max_size         = 5
  desired_capacity = 2

  launch_template {
    id = aws_launch_template.rover.id
  }

  lifecycle {
    ignore_changes = [desired_capacity] # the autoscaler owns this
  }
}
# end
