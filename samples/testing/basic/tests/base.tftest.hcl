# show
variables {
  site = "jezero"
}

run "plans_the_name" {
  command = plan # creates nothing

  assert {
    condition     = terraform_data.base.input == "jezero-base"
    error_message = "Wrong name."
  }
}

run "creates_it" { # command = apply is the default
  assert {
    condition     = output.name == "jezero-base"
    error_message = "Wrong output."
  }
}

run "rejects_long_names" {
  command = plan
  variables {
    site = "olympus-mons-north"
  }
  expect_failures = [var.site]
}
# end
