    make_lambda = -> do
      ->(jump, x: (next :value if jump)) { x }
    end
    f = make_lambda.call
    assert_equal(:given, f.call(true, x: :given))
    assert_nil(f.call(false))
    error = assert_raise_with_message(LocalJumpError, "unexpected next") { f.call(true) }
    assert_equal(:next, error.reason)
    assert_equal(:value, error.exit_value)
