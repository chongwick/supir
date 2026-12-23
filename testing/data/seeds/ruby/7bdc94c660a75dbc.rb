      -> { Float("_0x10") }.should.raise(ArgumentError)
      -> { Float("0_x10") }.should.raise(ArgumentError)
      -> { Float("0x_10") }.should.raise(ArgumentError)
      Float("_0x10", exception: false).should == nil
      Float("0_x10", exception: false).should == nil
      Float("0x_10", exception: false).should == nil
