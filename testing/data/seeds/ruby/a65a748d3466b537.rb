    enum = [1,2].to_enum
    enum.map { |v| v }.should == [1,2].each { |v| v }
