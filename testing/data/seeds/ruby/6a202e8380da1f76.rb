    obj = [42]
    obj.method(:to_s).hash.should == obj.method(:inspect).hash
