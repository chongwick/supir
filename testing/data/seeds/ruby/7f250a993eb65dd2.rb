    a = "stressed"
    a.reverse!.should.equal?(a)
    a.should == "desserts"

    "".reverse!.should == ""
