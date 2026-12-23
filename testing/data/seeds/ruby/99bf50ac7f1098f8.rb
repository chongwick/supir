    arr = [1, nil, 3, false, 5].to_enum.lazy.compact
    arr.should.instance_of?(Enumerator::Lazy)
    arr.force.should == [1, 3, false, 5]
