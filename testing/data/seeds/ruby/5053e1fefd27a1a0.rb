    buffer = IO::Buffer.new(0)

    assert_same buffer, buffer.clear
    assert_predicate buffer, :empty?
