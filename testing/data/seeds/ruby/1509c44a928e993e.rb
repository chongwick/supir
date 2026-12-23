    o = Object.new
    def o.to_s; 1; end
    assert_raise(TypeError) { String(o) }
    o.singleton_class.remove_method(:to_s)
    def o.to_s; "o"; end
    assert_equal("o", String(o))
    def o.to_str; "O"; end
    assert_equal("O", String(o))
    def o.respond_to?(*) false; end
    assert_raise(TypeError) { String(o) }
