    a = Class.new

    a_obj = a.new
    a_obj.singleton_class.attached_object.should == a_obj
