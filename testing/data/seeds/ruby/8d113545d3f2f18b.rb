    internal = IO::Buffer.new(128, IO::Buffer::READONLY)
    assert_predicate internal, :internal?
    assert_predicate internal, :readonly?

    mapped = IO::Buffer.new(IO::Buffer::PAGE_SIZE, IO::Buffer::READONLY)
    assert_predicate mapped, :mapped?
    assert_predicate mapped, :readonly?

    shared = IO::Buffer.new(128, IO::Buffer::SHARED)
    assert_predicate shared, :mapped?
    assert_predicate shared, :shared?

    private_buffer = IO::Buffer.new(128, IO::Buffer::PRIVATE)
    assert_predicate private_buffer, :mapped?
    assert_predicate private_buffer, :private?
