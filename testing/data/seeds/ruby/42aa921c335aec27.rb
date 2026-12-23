    buffer = IO::Buffer.new(IO::Buffer::PAGE_SIZE)
    assert_predicate buffer, :mapped?

    buffer.resize(0)
    assert_predicate buffer, :null?
    assert_equal "", buffer.get_string

    buffer.resize(1)
    assert_equal 1, buffer.size
