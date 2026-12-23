      n = [ 65, 66, 67 ]
      buffer = +"1234567890"
      n.pack("@3ccc", buffer: buffer).should == "123ABC"
