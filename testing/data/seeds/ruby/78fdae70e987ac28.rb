    m = Module.new
    assert_raise(NameError){ m.instance_eval { remove_const(:__FOO__) } }
