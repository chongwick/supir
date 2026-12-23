    klass = Data.define(:x, :y)
    d = klass.new(1, 2)

    d.deconstruct_keys([:a, :x]).should == {}
    d.deconstruct_keys([:x, :a]).should == {x: 1}
