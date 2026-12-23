    assert_raise(ArgumentError) do
      Marshal.load("\x04\x08l+\x04\x00\x00\x00\x40")
    end
    assert_raise(ArgumentError) do
      Marshal.load("\x04\x08l+\xfc\x00\x00\x00\x80")
    end
