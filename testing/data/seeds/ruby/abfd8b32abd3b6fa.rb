    receiver = Object.new
    error = KeyError.new(receiver: receiver)
    assert_equal(receiver, error.receiver)
    error = KeyError.new
    assert_raise(ArgumentError) {error.receiver}
