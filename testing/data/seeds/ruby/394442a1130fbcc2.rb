    map = ObjectSpace::WeakKeyMap.new

    map.key?(1).should == false
    map.key?(1.0).should == false
    map.key?(:a).should == false
    map.key?(true).should == false
    map.key?(false).should == false
    map.key?(nil).should == false
