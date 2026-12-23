      range = 'a'..'ab'
      range.include?('b').should == true
      range.include?('aa').should == true
      range.include?('ac').should == false
