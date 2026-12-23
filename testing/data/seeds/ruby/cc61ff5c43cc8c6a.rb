    hash = { a: 1 }.compare_by_identity
    Hash[hash].compare_by_identity?.should == false

    hash = {}.compare_by_identity
    Hash[hash].compare_by_identity?.should == false
