      hash_with_members = { 'a' => false, 'b' => false, 'c' => true, 'd' => false }
      hash_with_members.any? {|k,v| v == true}.should == true
