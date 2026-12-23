      str = +"\x00\xAA"
      str.bitwise_not!.should.equal?(str)
      str.should == "\xFF\x55"
