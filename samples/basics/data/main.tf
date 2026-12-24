# check: validate
# show
data "aws_ami" "debian" {
  most_recent = true
  owners      = ["136693071363"] # Debian

  filter {
    name   = "name"
    values = ["debian-13-amd64-*"]
  }
}

resource "aws_instance" "rover" {
  ami           = data.aws_ami.debian.id
  instance_type = "t3.micro"
}
# end
