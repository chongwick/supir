    klass = Class.new(String) { def initialize(*) = nil }
    str = klass.new(capacity: 4096)
    assert_equal("", str)
    assert_predicate(str, :ascii_only?)
    assert_equal('""', str.inspect)
    assert_equal("", str.encode(Encoding::UTF_8))
