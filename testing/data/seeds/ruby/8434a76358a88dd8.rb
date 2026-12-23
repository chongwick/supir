      array_with_members = [false, false, true, false]
      array_with_members.any? {|v| v == true }.should == true
