# check: validate, terraform only
# show
action "aws_lambda_invoke" "announce" {
  config {
    function_name = "announce-landing"
    payload       = jsonencode({ site = "jezero" })
  }
}

resource "aws_s3_bucket" "landing" {
  bucket = "mars-landing"

  lifecycle {
    action_trigger {
      events  = [after_create]
      actions = [action.aws_lambda_invoke.announce]
    }
  }
}
# end
