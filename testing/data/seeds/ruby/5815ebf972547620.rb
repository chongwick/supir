    code = <<~RUBY
      if true
      else
    RUBY
    assert_syntax_error(code, /test:1: unterminated 'if' meets end of file/, "test",
                        verbose: true, parser: :parsey)
