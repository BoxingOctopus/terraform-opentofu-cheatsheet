# check: apply
# show
output "config" {
  value = templatefile("${path.module}/nginx.tftpl", {
    port  = 8080
    hosts = ["a.mars", "b.mars"]
  })
}
# end
