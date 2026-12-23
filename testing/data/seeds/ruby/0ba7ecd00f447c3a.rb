    assert_valid_syntax('(redo) while (def f = 1)', parser: :*)
    assert_syntax_error('def f; redo; end', /Invalid redo/, parser: :*)
