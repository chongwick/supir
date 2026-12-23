    klass = Data.define(:x, :y)
    d = klass.new(1, 2)

    d.deconstruct_keys(nil).should == {x: 1, y: 2}
