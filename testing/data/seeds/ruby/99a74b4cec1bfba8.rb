      buffer = +"z"
      [1, 2].pack("C @!4 C", buffer: buffer)
      buffer.should == "z\x01\x00\x00\x02"
