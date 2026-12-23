    parent = Class.new { def m(*args, **kw) = [args, kw] }
    zsuper = Class.new(parent)
    self.class.tailcall(zsuper, "def m(a, b) = super")
    forwarding = Class.new(parent)
    self.class.tailcall(forwarding, "def m(...) = super(...)")

    assert_equal([[1, 2], {}], zsuper.new.m(1, 2))
    assert_equal([[1, 2], {k: 3}], forwarding.new.m(1, 2, k: 3))
