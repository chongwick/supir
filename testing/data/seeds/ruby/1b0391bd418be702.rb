    s = Object.new.singleton_class
    mod = s.const_set(:Foo, Module.new)
    assert_match(/::Foo$/, mod.name, '[Bug #14895]')
