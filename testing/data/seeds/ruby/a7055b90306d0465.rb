    string =
      IO::Buffer.string(7) do |buffer|
        buffer.set_string("ä test")
      end
    string.should == "\xC3\xA4 test".b
