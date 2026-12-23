      Enumerator::Lazy.new(Object.new, 100) {}.take(20).take(50).size.should == 20
      Enumerator::Lazy.new(Object.new, 100) {}.take(50).take(20).size.should == 20
