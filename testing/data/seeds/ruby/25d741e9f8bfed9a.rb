      range = 'a'..'aa'
      range.include?(Object.new).should == false
