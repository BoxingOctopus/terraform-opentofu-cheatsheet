# check: validate, tofu only
# show
terraform {
  encryption {
    key_provider "aws_kms" "main" {
      kms_key_id = "alias/tofu-state"
      region     = "ca-central-1"
      key_spec   = "AES_256"
    }

    method "aes_gcm" "main" {
      keys = key_provider.aws_kms.main
    }

    method "unencrypted" "old" {}

    state {
      method = method.aes_gcm.main

      fallback { # delete this after the first apply
        method = method.unencrypted.old
      }
    }
  }
}
# end
