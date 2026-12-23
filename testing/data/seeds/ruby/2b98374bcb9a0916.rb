    offset = -1
    message = "Offset (#{offset}) can't be negative!"
    assert_raise_with_message ArgumentError, message do
      File.open(__FILE__) {|file| IO::Buffer.map(file, nil, offset, IO::Buffer::READONLY)}
    end
