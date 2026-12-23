    c1 = Class.new { def foo; end }
    c2 = Class.new(c1) { def foo; end }
    assert_equal c1.instance_method(:foo), c2.instance_method(:foo).super_method
    c1.remove_method :foo
    assert_equal nil, c2.instance_method(:foo).super_method
