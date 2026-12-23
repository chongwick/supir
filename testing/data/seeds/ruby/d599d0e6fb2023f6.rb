    Class.new do
      (attr_writer :foo, 'bar').should == [:foo=, :bar=]
    end
