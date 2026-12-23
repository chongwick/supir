    obj = Object.new
    -> {
      obj.singleton_method(:not_existing)
    }.should.raise(NameError) { |e|
      # a NameError and not a NoMethodError
      e.class.should == NameError
    }
