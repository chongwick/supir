    bar = Module.new{def bar; 'bar'; end}
    foo = Module.new{def foo; 'foo'; end}
    m = Module.new
    c = Class.new{include m}
    m.prepend bar
    Class.new{include m}
    m.include foo
    assert_include c.ancestors, foo
    assert_equal "foo", c.new.foo
