    f = Module.new.module_eval(<<~RUBY)
      ->(jump, x = (class C; redo; end if jump)) do
        class C; next :body; end if jump
        x
      end
    RUBY
    assert_equal(:body, f.call(true, :given))
    assert_nil(f.call(false))
    error = assert_raise_with_message(LocalJumpError, "unexpected redo") { f.call(true) }
    assert_equal(:redo, error.reason)
    assert_nil(error.exit_value)
