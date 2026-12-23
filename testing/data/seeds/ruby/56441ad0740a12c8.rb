    hash = {1 => 2, 3 => 4, 5 => 6}
    hash.each { hash[1] = :foo }
    hash.should == {1 => :foo, 3 => 4, 5 => 6}
