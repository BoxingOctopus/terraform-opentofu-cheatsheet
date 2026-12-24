# check: validate
# show
terraform {
  backend "azurerm" { # locks by itself
    resource_group_name  = "state"
    storage_account_name = "marsstate"
    container_name       = "tfstate"
    key                  = "network.tfstate"
    use_azuread_auth     = true
  }
}
# end
