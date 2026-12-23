    m = Module.new { def hello; "hello"; end }
    base = Class.new { extend m }
    sub = Class.new(base)

    from_module = m.instance_method(:hello)
    from_base   = base.method(:hello).unbind
    from_sub    = sub.method(:hello).unbind

    assert_equal(from_module, from_base)
    assert_equal(from_module, from_sub)
    assert_equal(from_base, from_sub)
