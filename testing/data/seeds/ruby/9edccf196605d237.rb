    size = File.size(__FILE__) + 1
    file_size = File.size(__FILE__)
    message = "Size (#{size}) can't be larger than file size (#{file_size})"
    assert_raise_with_message ArgumentError, message do
      File.open(__FILE__) {|file| IO::Buffer.map(file, size, 0, IO::Buffer::READONLY)}
    end
