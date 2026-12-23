    assert_raise_with_message(TypeError, /not a symbol/) {Struct.new(:a, {})}
    assert_raise_with_message(TypeError, /not a symbol/) {Struct.new(:a, {name: "b"})}
