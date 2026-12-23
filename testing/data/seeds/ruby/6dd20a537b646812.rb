    h = {}.compare_by_identity
    k1 = 'pear'.dup
    h[k1] = :red
    k2 = 'pear'.dup
    h[k2] = :green
    h.size.should == 2
    h.keys.grep(/pear/).size.should == 2
    h.assoc('pear').should == ['pear', :red]
