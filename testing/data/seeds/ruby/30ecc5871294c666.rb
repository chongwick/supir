    file_size = File.size(__FILE__)
    alignment_count = file_size / IO::Buffer::MAP_ALIGNMENT
    offset = IO::Buffer::MAP_ALIGNMENT * (alignment_count + 1)
    message = "Offset (#{offset}) can't be larger than file size (#{file_size})"
    assert_raise_with_message ArgumentError, message do
      File.open(__FILE__) {|file| IO::Buffer.map(file, nil, offset, IO::Buffer::READONLY)}
    end

    if alignment_count > 0
      offset = IO::Buffer::MAP_ALIGNMENT * alignment_count
      available_size = file_size - offset
      size = available_size + 1
      maximum_alignment_count = (file_size - size) / IO::Buffer::MAP_ALIGNMENT
      maximum_offset = IO::Buffer::MAP_ALIGNMENT * maximum_alignment_count
      message = "Offset (#{offset}) can't be larger than #{maximum_offset} " +
                "for requested size (#{size})"
      assert_raise_with_message ArgumentError, message do
        File.open(__FILE__) {|file| IO::Buffer.map(file, size, offset, IO::Buffer::READONLY)}
      end
    end
