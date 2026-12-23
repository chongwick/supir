    a, b, c = :'foo', :'+', :'Foo__9'
    a.should.is_a?(Symbol)
    a.inspect.should == ':foo'
    b.should.is_a?(Symbol)
    b.inspect.should == ':+'
    c.should.is_a?(Symbol)
    c.inspect.should == ':Foo__9'
