    set = Set.new.compare_by_identity
    set << :foo
    set.compare_by_identity.should.equal?(set)
    set.should.compare_by_identity?
    set.to_a.should == [:foo]
