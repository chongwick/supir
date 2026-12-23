    a = [1, 2, 3, 4]
    b = [1, 2, 3, 4]
    def a.a_singleton_method; end
    aa = a.clone
    bb = b.clone

    a.respond_to?(:a_singleton_method).should == true
    b.respond_to?(:a_singleton_method).should == false
    aa.respond_to?(:a_singleton_method).should == true
    bb.respond_to?(:a_singleton_method).should == false
