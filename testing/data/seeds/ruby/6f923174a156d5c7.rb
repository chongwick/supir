    str = "a" * 100
    writer = Object.new
    writer.define_singleton_method(:write) do |s|
      str.replace("")
      s.bytesize
    end
    # The padding tunes the dump buffer level so that the flush (which calls
    # the write method above) happens while the length of str is being
    # written, right before its payload is copied from its buffer.
    assert_raise(RuntimeError) do
      (0..10_000).each do |i|
        str.replace("a" * 100)
        Marshal.dump(["x" * i, str], writer)
      end
    end
