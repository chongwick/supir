    default = {bar: 42}
    h = Hash.new(default)
    h.dig(:foo).should.equal? default
    h.dig(:foo, :bar).should == 42
