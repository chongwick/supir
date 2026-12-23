    Enumerator::Chain.new.inspect.should == "#<Enumerator::Chain: []>"
    Enumerator::Chain.new(1..2, 3..4).inspect.should == "#<Enumerator::Chain: [1..2, 3..4]>"
