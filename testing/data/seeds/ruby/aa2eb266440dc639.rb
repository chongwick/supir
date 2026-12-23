    receiver = Object.new
    error = KeyError.new(receiver: receiver, key: :key)
    assert_equal([receiver, :key],
                 [error.receiver, error.key])
