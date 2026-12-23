    a_pairs = { 'a' => 9, 'c' => 4, 'b' => 5, 'd' => 2 }.select { |k,v| v % 2 == 0 }
    a_pairs.should.instance_of?(Hash)
    a_pairs.sort.should == [['c', 4], ['d', 2]]
