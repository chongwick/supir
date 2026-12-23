    h = {x: []}.merge(x: nil) { |_k, v1, _v2| v1 }
    assert_equal({x: []}, h)
