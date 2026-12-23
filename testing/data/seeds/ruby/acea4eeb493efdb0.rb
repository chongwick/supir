    bug21168 = '[Bug #21168]'
    assert_valid_syntax('foo(bar baz do end)', bug21168)
    assert_syntax_error('foo[bar baz do end]', /unexpected 'do'/, bug21168)
    assert_syntax_error('foo[bar baz do end] = 1', /unexpected 'do'/, bug21168)
    assert_syntax_error('foo[bar baz do end] += 1', /unexpected 'do'/, bug21168)
    assert_syntax_error('a, foo[bar baz do end] = 1, 2', /unexpected 'do'/, bug21168)
