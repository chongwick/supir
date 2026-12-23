    t = Thread.new {}

    # Make sure that the thread terminates
    Thread.pass while t.status

    assert_raise(TypeError) {t.join(:foo)}

    limit = Struct.new(:to_f, :count).new(0.05)
    assert_same(t, t.join(limit))
