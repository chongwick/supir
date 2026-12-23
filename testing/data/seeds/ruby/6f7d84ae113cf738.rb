    bug11970 = '[ruby-core:72777] [Bug #11970]'
    h = {}
    k = [:key]
    h[*k], = ["ok", "ng"]
    assert_equal("ok", h[:key], bug11970)
