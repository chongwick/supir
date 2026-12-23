      Enumerator::Lazy.new(Object.new, 100) {}.drop(20).drop(50).size.should == 30
      Enumerator::Lazy.new(Object.new, 100) {}.drop(50).drop(20).size.should == 30
