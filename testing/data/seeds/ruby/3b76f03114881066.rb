    obj = Object.new
    def obj.foo; 42; end
    obj.singleton_method(:foo).call.should == 42
