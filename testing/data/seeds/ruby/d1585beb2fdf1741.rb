      string_subclass = Class.new(String)
      str = string_subclass.new("abc")
      str.instance_variable_set(:@ivar, 1)
      $-0 = str
      $-0.should.frozen?
      $-0.should.instance_of?(String)
      $-0.should_not.instance_variable_defined?(:@ivar)
      $-0.should == str
