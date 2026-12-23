      string_subclass = Class.new(String)
      str = string_subclass.new("abc")
      str.instance_variable_set(:@ivar, 1)
      $/ = str
      $/.should.frozen?
      $/.should.instance_of?(String)
      $/.should_not.instance_variable_defined?(:@ivar)
      $/.should == str
