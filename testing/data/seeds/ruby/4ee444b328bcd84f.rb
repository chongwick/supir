    buffer = IO::Buffer.new(0)

    assert_equal [], buffer.each_byte.to_a
