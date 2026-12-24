# check: validate
# show
data "terraform_remote_state" "network" {
  backend = "s3"
  config = {
    bucket = "mars-state"
    key    = "network/terraform.tfstate"
    region = "ca-central-1"
  }
}

resource "aws_instance" "rover" {
  ami           = "ami-0abcd1234example00"
  instance_type = "t3.micro"
  subnet_id     = data.terraform_remote_state.network.outputs.subnet_id
}
# end
