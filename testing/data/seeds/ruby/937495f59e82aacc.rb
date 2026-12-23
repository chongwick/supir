    alignment = IO::Buffer::MAP_ALIGNMENT
    message = "Offset (1) must be a multiple of IO::Buffer::MAP_ALIGNMENT (#{alignment})!"

    File.open(__FILE__) do |file|
      assert_raise_with_message(ArgumentError, message) do
        IO::Buffer.map(file, 1, 1, IO::Buffer::READONLY)
      end
    end
