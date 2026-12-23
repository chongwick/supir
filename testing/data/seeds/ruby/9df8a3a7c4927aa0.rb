    enum = ENV.each_pair
    enum.should.instance_of?(Enumerator)
    enum.each do |name, value|
      ENV[name].should == value
    end
