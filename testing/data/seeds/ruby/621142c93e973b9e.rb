      n = [ 65, 66, 67 ]
      buffer = +"123456"
      n.pack("@3ccc", buffer: buffer).should == "123ABC"
