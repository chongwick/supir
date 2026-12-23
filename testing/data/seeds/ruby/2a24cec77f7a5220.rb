    source_code = Object.new
    def source_code.to_str() "1" end

    a = BasicObject.new
    a.instance_eval(source_code).should == 1
