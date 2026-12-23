    assert_raise(ArgumentError) do
      Marshal.load("\x04\bl?")
    end
