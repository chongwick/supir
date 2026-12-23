    h = {a: 1}
    obj = Object.new
    obj.define_singleton_method(:to_hash) { h }
    h.replace(obj)
    assert_equal({a: 1}, h)
