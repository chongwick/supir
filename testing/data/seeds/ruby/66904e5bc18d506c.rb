      enum = "hello".each_byte
      enum.should.instance_of?(Enumerator)
      enum.to_a.should == [104, 101, 108, 108, 111]
