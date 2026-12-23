    elt = [1]
    set = Set.new
    set << elt
    set.member?(elt.dup).should == true
    set.compare_by_identity
    set.member?(elt.dup).should == false
