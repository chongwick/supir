      hash = Marshal.load(Marshal.dump({foo: 42}), freeze: true)
      hash.should == {foo: 42}
      hash.should.frozen?
