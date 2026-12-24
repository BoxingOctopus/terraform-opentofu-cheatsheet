# check: validate
# show
resource "aws_db_instance" "logbook" {
  identifier                  = "logbook"
  engine                      = "postgres"
  instance_class              = "db.t4g.micro"
  allocated_storage           = 20
  username                    = "captain"
  manage_master_user_password = true
  deletion_protection         = true # AWS says no

  lifecycle {
    prevent_destroy = true # the plan fails
  }
}
# end
