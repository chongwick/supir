    m1 = Module.new { def calc(x) x end }
    m2 = Module.new { prepend(m1) }
    c1 = Class.new { prepend(m2) }
    m2dup = m2.dup
    m2dup.ancestors.should == [m1,m2dup]
    c2 = Class.new { prepend(m2dup) }
    c1.ancestors[0,3].should == [m1,m2,c1]
    c1.new.should.is_a?(m1)
    c2.ancestors[0,3].should == [m1,m2dup,c2]
    c2.new.should.is_a?(m1)
