    buf = IO::Buffer.new(10)
    assert_equal :ok, (buf.locked { break :ok })

    # should be unlocked now and can be locked again
    refute_predicate buf, :locked?
    buf.locked { }
