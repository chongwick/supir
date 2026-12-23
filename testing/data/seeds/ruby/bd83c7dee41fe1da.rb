        inf = Float::INFINITY
        (0..inf).bsearch { |x| x == inf }.should == inf
        (0...inf).bsearch { |x| x == inf }.should == nil
        (-inf..0).bsearch { |x| x != -inf }.should == -Float::MAX
        (-inf...0).bsearch { |x| x != -inf }.should == -Float::MAX
        (inf..inf).bsearch { |x| true }.should == inf
        (inf...inf).bsearch { |x| true }.should == nil
        (-inf..-inf).bsearch { |x| true }.should == -inf
        (-inf...-inf).bsearch { |x| true }.should == nil
        (inf..0).bsearch { true }.should == nil
        (inf...0).bsearch { true }.should == nil
        (0..-inf).bsearch { true }.should == nil
        (0...-inf).bsearch { true }.should == nil
        (inf..-inf).bsearch { true }.should == nil
        (inf...-inf).bsearch { true }.should == nil
        (0..inf).bsearch { |x| x >= 3 }.should == 3.0
        (0...inf).bsearch { |x| x >= 3 }.should == 3.0
        (-inf..0).bsearch { |x| x >= -3 }.should == -3.0
        (-inf...0).bsearch { |x| x >= -3 }.should == -3.0
        (-inf..inf).bsearch { |x| x >= 3 }.should == 3.0
        (-inf...inf).bsearch { |x| x >= 3 }.should == 3.0
        (0..inf).bsearch { |x| x >= Float::MAX }.should == Float::MAX
        (0...inf).bsearch { |x| x >= Float::MAX }.should == Float::MAX
