    m = /(?<x>b..)/.match("foobarbaz")
    assert_equal("foobarbaz", m.string)
