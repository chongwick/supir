      string =
        IO::Buffer.string(4) do |buffer|
          buffer.set_string("meat")
          buffer.free
          buffer.null?.should == true
        end
      string.should == "meat"
