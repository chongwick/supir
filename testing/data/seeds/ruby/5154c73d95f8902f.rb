    buffer = IO::Buffer.new(0)

    assert_equal [], buffer.each(:U8).to_a
