# check: apply
# show
resource "terraform_data" "greet" {
  triggers_replace = [filemd5("${path.module}/greet.sh")]

  provisioner "local-exec" {
    command     = "sh greet.sh"
    working_dir = path.module
    environment = { NAME = "Mars" }
  }
}
# end
