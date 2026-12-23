    error = KeyError.new(key: :key)
    assert_equal(:key, error.key)
    error = KeyError.new
    assert_raise(ArgumentError) {error.key}
