    buffer = IO::Buffer.new(1024, IO::Buffer::INTERNAL)
    assert_equal 1024, buffer.size
    refute_predicate buffer, :external?
    assert_predicate buffer, :internal?
    refute_predicate buffer, :mapped?
