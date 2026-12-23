    a = Class.new(Class.new { def m = [:p] }) { def m = [:a, *super] }
    b = Class.new(a)
    c = Class.new(b)
    b.define_method(:n, a.instance_method(:m))
    b.send(:private, :n)
    c.new.send(:n)
    b.alias_method :n, :m
    assert_equal([:a, :p], b.new.n)
