    x = Object.new
    xs = class << x; self; end
    xs.should == x.singleton_class
