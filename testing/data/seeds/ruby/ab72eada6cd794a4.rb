    Enumerator::Lazy.new(Object.new, 100) {}.take(20).size.should == 20
    Enumerator::Lazy.new(Object.new, 100) {}.take(200).size.should == 100
