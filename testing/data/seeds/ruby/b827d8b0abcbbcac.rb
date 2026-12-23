    source = '(?:(?:foo)?|(?:bar)?)*' * 100000
    assert_raise(RegexpError) { Regexp.new(source) }
    assert_raise(SyntaxError) { eval("/#{source}/") }
