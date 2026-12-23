      a = [1, 2, 3, 4, 5]
      a.rotate!(2).should.equal?(a)
      a.should == [3, 4, 5, 1, 2]
      a.rotate!(-12).should.equal?(a)
      a.should == [1, 2, 3, 4, 5]
      a.rotate!(13).should.equal?(a)
      a.should == [4, 5, 1, 2, 3]
