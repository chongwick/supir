    t = Time.now
    t.freeze
    t2 = t.dup
    t2.frozen?.should == false
