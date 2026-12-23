    io = IO.allocate
    assert_raise(IOError) { io.close }
