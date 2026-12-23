    not_string = Object.new

    assert_raise TypeError do
      IO::Buffer.for(not_string)
    end
