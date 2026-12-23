    receiver = Object.new
    error = KeyError.new("Message", receiver: receiver, key: :key)
    assert_equal(["Message", receiver, :key],
                 [error.message, error.receiver, error.key])
