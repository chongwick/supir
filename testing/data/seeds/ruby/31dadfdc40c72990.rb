    code = <<~RUBY
      class Foo
        def a
          if x
        end
        end
        def b
    RUBY
    assert_syntax_error(code, /test:6: unterminated 'def' meets end of file/, "test", parser: :parsey)
