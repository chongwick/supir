    klass = Data.define(:x, :y)
    d = klass.new(1, 2)

    d.deconstruct_keys([:x, :y]).should == {x: 1, y: 2}
    d.deconstruct_keys([:x]    ).should == {x: 1}
    d.deconstruct_keys([]      ).should == {}
