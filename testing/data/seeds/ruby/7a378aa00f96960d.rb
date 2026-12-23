    enum = ENV.each_value
    enum.should.instance_of?(Enumerator)
    enum.to_a.should == ENV.values
