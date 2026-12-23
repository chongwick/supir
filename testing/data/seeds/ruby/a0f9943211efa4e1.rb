        range = 'a'..'aa'
        object = Object.new
        def object.to_str; 'b'; end
        range.include?(object).should == true
