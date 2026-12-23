    assert_raise(ArgumentError) do
      IO::Buffer.new(128, IO::Buffer::EXTERNAL)
    end

    assert_raise(ArgumentError) do
      IO::Buffer.new(128, IO::Buffer::INTERNAL | IO::Buffer::MAPPED)
    end

    assert_raise(ArgumentError) do
      IO::Buffer.new(128, IO::Buffer::INTERNAL | IO::Buffer::SHARED)
    end

    assert_raise(ArgumentError) do
      IO::Buffer.new(128, IO::Buffer::INTERNAL | IO::Buffer::PRIVATE)
    end

    assert_raise(ArgumentError) do
      IO::Buffer.new(128, IO::Buffer::MAPPED | IO::Buffer::SHARED | IO::Buffer::PRIVATE)
    end
