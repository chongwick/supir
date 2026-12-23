    a = [1]
    a.rotate!.should.equal?(a)
    a.should == [1]
    a.rotate!(2).should.equal?(a)
    a.should == [1]
    a.rotate!(-21).should.equal?(a)
    a.should == [1]

    a = []
    a.rotate!.should.equal?(a)
    a.should == []
    a.rotate!(2).should.equal?(a)
    a.should == []
    a.rotate!(-21).should.equal?(a)
    a.should == []
