    IO::Buffer.string(0) do |buffer|
      buffer.null?.should == false
    end
