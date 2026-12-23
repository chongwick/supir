    data = { "key" => { "key2" => 1 } }
    kk = vv = nil
    data.all? { |(k, v)| kk, vv = k, v }
    assert_equal(kk, "key")
    assert_equal(vv, { "key2" => 1 })
