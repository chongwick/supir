    obj = BasicObject.new
    def obj.to_a; [2, 3, 4]; end
    [1, *obj].should == [1, 2, 3, 4]
