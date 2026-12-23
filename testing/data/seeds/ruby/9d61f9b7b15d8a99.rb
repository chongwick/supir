    assert_equal("bar", :"foobarbaz".match(/bar/).to_s)

    o = Class.new(Regexp) {
      def match(x, y, z) = x + y + z
    }.new('foo')
    assert_equal("foobarbaz", :"foo".match(o, "bar", "baz"))
    x = nil
    :"foo".match(o, "bar", "baz") {|y| x = y }
    assert_equal("foobarbaz", x)

    assert_raise(ArgumentError) { :"foo".match }
