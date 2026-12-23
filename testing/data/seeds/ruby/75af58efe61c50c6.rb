    a = Class.new
    singleton_class = (class << a; self; end)

    singleton_class.attached_object.should == a
