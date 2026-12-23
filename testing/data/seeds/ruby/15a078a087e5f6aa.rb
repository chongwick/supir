      bytes = [256].pack("r")
      (bytes + "\xFF").unpack("rrrr").should == [256, nil, nil, nil]
