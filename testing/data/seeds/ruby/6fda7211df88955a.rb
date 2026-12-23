    source = '(?:foobar){0,100}' * 100000
    assert_raise(RegexpError) { Regexp.new(source) }
    assert_raise(SyntaxError) { eval("/#{source}/") }
