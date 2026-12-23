    enum = ENV.each_key
    enum.should.instance_of?(Enumerator)
    enum.to_a.should == ENV.keys
