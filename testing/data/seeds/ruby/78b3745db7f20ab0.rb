        inf = Float::INFINITY
        (0..inf).bsearch { |x| x == inf ? 0 : 1 }.should == inf
        (0...inf).bsearch { |x| x == inf ? 0 : 1 }.should == nil
        (-inf...0).bsearch { |x| x == -inf ? 0 : -1 }.should == -inf
        (-inf..0).bsearch { |x| x == -inf ? 0 : -1 }.should == -inf
        (inf..inf).bsearch { 0 }.should == inf
        (inf...inf).bsearch { 0 }.should == nil
        (-inf..-inf).bsearch { 0 }.should == -inf
        (-inf...-inf).bsearch { 0 }.should == nil
        (inf..0).bsearch { 0 }.should == nil
        (inf...0).bsearch { 0 }.should == nil
        (0..-inf).bsearch { 0 }.should == nil
        (0...-inf).bsearch { 0 }.should == nil
        (inf..-inf).bsearch { 0 }.should == nil
        (inf...-inf).bsearch { 0 }.should == nil
        (-inf..inf).bsearch { |x| 3 - x }.should == 3.0
        (-inf...inf).bsearch { |x| 3 - x }.should == 3.0
        (0...inf).bsearch { |x| x >= Float::MAX ? 0 : 1 }.should == Float::MAX
