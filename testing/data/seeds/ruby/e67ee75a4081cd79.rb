    a, b = :'foo bar', %s{foo bar}
    b.should.is_a?(Symbol)
    b.inspect.should == ':"foo bar"'
    b.should == a
