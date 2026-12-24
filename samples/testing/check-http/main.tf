# check: validate
# show
check "site_is_up" {
  data "http" "home" {
    url = "https://example.com"
  }

  assert {
    condition     = data.http.home.status_code == 200
    error_message = "Got ${data.http.home.status_code}."
  }
}
# end
