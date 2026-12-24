# check: plan
# show
resource "terraform_data" "db" {
  triggers_replace = "v2"

  lifecycle {
    prevent_destroy = true
    ignore_changes  = [triggers_replace] # or put the old value back
  }
}
# end
