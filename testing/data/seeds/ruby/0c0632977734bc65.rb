    buffer = IO::Buffer.for("abc")

    assert_equal buffer, IO::Buffer.for("abc")
    assert_not_equal buffer, IO::Buffer.for("abd")
    assert_not_equal buffer, IO::Buffer.for("ab")
    assert_not_equal buffer, "abc"
