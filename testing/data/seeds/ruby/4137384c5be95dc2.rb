      a = [1, 2, 3, 4, 5]
      a.rotate!.should.equal?(a)
      a.should == [2, 3, 4, 5, 1]
