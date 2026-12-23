      "foo".unpack("A4^").should == ["foo", 3]
      "foo".unpack("a4^").should == ["foo", 3]
      "foo".unpack("Z5^").should == ["foo", 3]
