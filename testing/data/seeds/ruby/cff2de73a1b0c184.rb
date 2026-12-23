    c = Class.new { def foo = 1 }
    s = Class.new(c)
    o = c.new
    so = s.new
    call = ->(x) { x.foo }
    2.times { assert_equal(1, call.(o)) }
    2.times { assert_equal(1, call.(so)) }
    s.class_eval do
      private
      define_method(:foo, instance_method(:foo))
    end
    assert_send([s, :private_method_defined?, :foo])
    assert_not_send([c, :private_method_defined?, :foo])
    2.times { assert_equal(1, call.(o)) }
    assert_raise(NoMethodError) { so.foo }
