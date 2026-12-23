    assert_equal([], %W( ))
    assert_syntax_error('%w[abc', /unterminated list/)
