        range = 'a'..'aa'
        range.include?(nil).should == false
        range.include?([]).should == false
