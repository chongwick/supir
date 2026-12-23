    File.open(__FILE__) do |file|
      assert_raise(ArgumentError) do
        IO::Buffer.map(file, nil, 0, IO::Buffer::INTERNAL)
      end

      assert_raise(ArgumentError) do
        IO::Buffer.map(file, nil, 0, IO::Buffer::EXTERNAL)
      end

      assert_raise(ArgumentError) do
        IO::Buffer.map(file, nil, 0, IO::Buffer::SHARED | IO::Buffer::PRIVATE)
      end
    end
