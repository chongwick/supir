    m = /(?<x>b..)/.match("foobarbaz")
    assert_equal("bar", m.to_s)
