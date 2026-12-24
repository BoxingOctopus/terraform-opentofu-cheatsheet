# check: apply, tofu only
# show
variable "passphrase" {
  type      = string
  sensitive = true
}

terraform {
  encryption {
    key_provider "pbkdf2" "main" {
      passphrase = var.passphrase # 16 characters or more
    }

    method "aes_gcm" "main" {
      keys = key_provider.pbkdf2.main
    }

    state {
      method   = method.aes_gcm.main
      enforced = true # refuse to write plain text
    }

    plan {
      method   = method.aes_gcm.main
      enforced = true
    }
  }
}
# end
