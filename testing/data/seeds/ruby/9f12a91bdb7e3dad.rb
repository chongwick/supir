    buffer = IO::Buffer.new(4)
    buffer.set_string("test")
    buffer.free
    assert_predicate buffer, :null?

    buffer.resize(8)
    assert_equal 8, buffer.size
    refute_predicate buffer, :null?
