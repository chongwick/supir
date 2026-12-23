    obj = Object.new
    obj.define_singleton_method(:test) { "world!" }
    obj.test.should == "world!"
    -> {
      Object.new.test
    }.should.raise(NoMethodError)
