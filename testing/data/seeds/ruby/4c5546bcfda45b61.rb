    assert_warning(<<~WARN) do
      test:2: warning: symbol literal in condition
      test:3: warning: string literal in flip-flop
    WARN
      eval(<<~RUBY, nil, "test")
        if (
          :c &&
          (""..false)
        )
        end
      RUBY
    end
