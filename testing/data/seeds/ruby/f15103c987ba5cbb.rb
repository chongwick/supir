    assert_valid_syntax("def f(&nil) end")
    assert_valid_syntax("def f(a, &nil) end")
    assert_valid_syntax("def f(*rest, &nil) end")
    assert_valid_syntax("def f(*rest, p, &nil) end")
    assert_valid_syntax("def f(a, *rest, &nil) end")
    assert_valid_syntax("def f(a, *rest, p, &nil) end")
    assert_valid_syntax("def f(a, k: nil, &nil) end")
    assert_valid_syntax("def f(a, k: nil, **kw, &nil) end")
    assert_valid_syntax("def f(a, *rest, k: nil, &nil) end")
    assert_valid_syntax("def f(a, *rest, k: nil, **kw, &nil) end")
    assert_valid_syntax("def f(a, *rest, p, k: nil, &nil) end")
    assert_valid_syntax("def f(a, *rest, p, k: nil, **kw, &nil) end")

    obj = Object.new
    obj.instance_eval "def f(&nil) end"
    assert_raise_with_message(ArgumentError, /block accepted/) {obj.f {}}
    assert_raise_with_message(ArgumentError, /block accepted/) {obj.f(&proc {})}
