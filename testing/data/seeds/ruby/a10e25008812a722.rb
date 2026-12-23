    hash = {a: 1, b: 2}

    hash.deconstruct_keys([:a]).should == {a: 1, b: 2}
    hash.deconstruct_keys(0   ).should == {a: 1, b: 2}
    hash.deconstruct_keys(''  ).should == {a: 1, b: 2}
