    o = Object.new
    def o.to_i; nil; end
    assert_raise(TypeError) { Integer(o) }
    o.singleton_class.remove_method(:to_i)
    def o.to_i; 42; end
    assert_equal(42, Integer(o))
    def o.respond_to?(*) false; end
    assert_raise(TypeError) { Integer(o) }
