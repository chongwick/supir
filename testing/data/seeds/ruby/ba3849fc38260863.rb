    buffer = File.open(__FILE__) {|file| IO::Buffer.map(file, 30, 0, IO::Buffer::READONLY)}
    assert_equal 30, buffer.size

    contents = buffer.get_string
    assert_equal "# frozen_string_literal: false", contents
    assert_equal Encoding::BINARY, contents.encoding
