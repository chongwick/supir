      enum = Enumerator.produce(a: 1, b: 1) {}
      enum.take(1).should == [{a: 1, b: 1}]
