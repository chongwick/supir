    assert_valid_syntax('def foo(...) super {}; end')
    assert_valid_syntax('def foo(...) super() {}; end')
    assert_syntax_error('def foo(...) super(...) {}; end', /both block arg and actual block/)
    assert_syntax_error('def foo(...) super(1, ...) {}; end', /both block arg and actual block/)
