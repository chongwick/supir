      bytes = [256].pack("R")
      (bytes + "\xFF").unpack("RRRR").should == [256, nil, nil, nil]
