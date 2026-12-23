    Class.new do
      -> {
        undef not_exist
      }.should.raise(NameError) { |e|
        # a NameError and not a NoMethodError
        e.class.should == NameError
      }
    end
