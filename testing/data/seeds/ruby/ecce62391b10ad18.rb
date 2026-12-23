    obj = Object.new
    c = obj.singleton_class
    obj.freeze
    assert_raise_with_message(FrozenError, /frozen Object/) {
      c.class_eval {def f; end}
    }
