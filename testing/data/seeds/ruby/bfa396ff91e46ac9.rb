      "foo   ".unpack("A*^").should == ["foo", 6]
      "foo\0".unpack("Z*^").should == ["foo", 4]
      "foo\0\0\0".unpack("Z5^").should == ["foo", 5]
