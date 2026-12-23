    io = IO.for_fd(0, path: "Fake Path", autoclose: false)
    assert_match %r"Fake Path", io.inspect
    assert_equal "Fake Path", io.path
