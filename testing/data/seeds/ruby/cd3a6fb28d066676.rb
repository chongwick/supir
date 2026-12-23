    Enumerator::Lazy.new(Object.new, 100) {}.drop(20).size.should == 80
    Enumerator::Lazy.new(Object.new, 100) {}.drop(200).size.should == 0
