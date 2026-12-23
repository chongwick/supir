      array = Marshal.load(Marshal.dump([1, 2, 3]), freeze: true)
      array.should == [1, 2, 3]
      array.should.frozen?
