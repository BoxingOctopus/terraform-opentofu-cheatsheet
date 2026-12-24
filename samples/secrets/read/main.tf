# check: validate
# show
ephemeral "aws_secretsmanager_secret_version" "db" {
  secret_id = "logbook-db"
}

resource "aws_db_instance" "logbook" {
  identifier          = "logbook"
  engine              = "postgres"
  instance_class      = "db.t4g.micro"
  allocated_storage   = 20
  username            = "captain"
  password_wo         = ephemeral.aws_secretsmanager_secret_version.db.secret_string
  password_wo_version = 1
}
# end
