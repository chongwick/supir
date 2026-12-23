    Class.new do
      (attr_accessor :foo, 'bar').should == [:foo, :foo=, :bar, :bar=]
    end
