    assert_raise_with_message(TypeError, /singleton class/) { Integer.singleton_class.new }
    assert_raise_with_message(TypeError, /singleton class/) { Class.new.singleton_class.new }
    assert_raise_with_message(TypeError, /singleton class/) { Class.singleton_class.new }
