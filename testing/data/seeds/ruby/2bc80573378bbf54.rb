    hash = {1 => 2, 3 => 4, 5 => 6}
    hash2 = {1 => :foo, 3 => :bar}
    hash.each { hash.merge!(hash2) }
    hash.should == {1 => :foo, 3 => :bar, 5 => 6}
