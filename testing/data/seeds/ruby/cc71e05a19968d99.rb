    code = <<~RUBY
      def a
        x = if true
          1
        end
        -> {
      }
    RUBY
    assert_syntax_error(code, /test:1: unterminated 'def' meets end of file/, "test", parser: :parsey)
