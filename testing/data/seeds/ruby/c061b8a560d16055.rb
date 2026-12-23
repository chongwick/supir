        -> { Float("0x1_0a") }.should.raise(ArgumentError)
        Float("0x1_0a", exception: false).should == nil
