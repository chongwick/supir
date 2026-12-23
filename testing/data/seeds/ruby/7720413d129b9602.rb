      n = [ 65, 66, 67 ]
      buffer = +"123"
      n.pack("@6ccc", buffer: buffer).should == "123\0\0\0ABC"
