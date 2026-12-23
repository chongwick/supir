    buffer = IO::Buffer.new(1024, IO::Buffer::MAPPED)
    assert_equal 1024, buffer.size
    refute_predicate buffer, :external?
    refute_predicate buffer, :internal?
    assert_predicate buffer, :mapped?
