    object = Object.new
    def object.to_hash = {a: 1}

    assert_equal({a: 1}, {**object, **nil})
    assert_equal({a: 1}, {**nil, **object})
    assert_raise(TypeError) { {**1, **nil} }
    assert_raise(TypeError) { {**"string", **nil} }
    assert_raise(TypeError) { {**[1], **nil} }
    assert_raise(TypeError) { {**Object.new, **nil} }
