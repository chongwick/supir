    Class.new do
      (attr_reader :foo, 'bar').should == [:foo, :bar]
    end
