    code = <<~RUBY
      class Foo
        def a
          if x
            1
        end
      end
    RUBY
    assert_syntax_error(code, /test:3: 'if' may be missing its 'end'; the 'end' at line 5 is indented less/,
                        "test", parser: :parsey)
