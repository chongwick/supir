    IO::Buffer.string(0) do |buffer|
      buffer.empty?.should == true
    end
