    buf = IO::Buffer.new(10)
    assert_equal :ok, (catch(:bug21882) { buf.locked { throw :bug21882, :ok } })

    # should be unlocked now and can be locked again
    refute_predicate buf, :locked?
    buf.locked { }
