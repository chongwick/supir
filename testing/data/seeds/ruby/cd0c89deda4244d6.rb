    str = "cold".freeze
    str.frozen?.should == true
    -> { str.setbyte(3,96) }.should.raise(FrozenError)
