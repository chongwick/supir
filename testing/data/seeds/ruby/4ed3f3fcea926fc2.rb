    x = Object.new
    def x.foo(a,b,c); [a,b,c]; end

    c = x.method(:foo).curry
    c.should.is_a?(Proc)
    c.call(1).call(2, 3).should == [1,2,3]
