    string =
      IO::Buffer.string(0) do |buffer|
        buffer.size.should == 0
      end
    string.should == ""
