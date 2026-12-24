# check: validate
# show
variable "base_dir" {
  type    = string
  default = "./modules"
  const   = true # must be known at init
}

module "dome" {
  source = "${var.base_dir}/dome"
}
# end
