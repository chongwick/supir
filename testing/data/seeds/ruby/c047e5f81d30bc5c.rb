    assert_raise TypeError do
      IO::Buffer.map("foobar")
    end
