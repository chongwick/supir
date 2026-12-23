    code = "def f\n\tif <<A; end; if y\n\#{if z; end}\nA\n"
    assert_syntax_error(code + "       end\n", /test:2: 'if' may be missing its 'end'/, "test", parser: :parsey)
    assert_syntax_error(code + "        end\n", /test:1: unterminated 'def' meets end of file/, "test", parser: :parsey)
