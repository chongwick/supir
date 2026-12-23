    assert_syntax_error("tap { it; it = it; (m do end) ? it : _2 }",
                        /numbered parameters are not allowed when 'it' is already used/,
                        parser: :*)
