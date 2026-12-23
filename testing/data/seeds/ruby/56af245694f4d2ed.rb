    klass = String.singleton_class
    -> { klass.send :undef_method, :not_exist }.should.raise(NameError, /undefined method [`']not_exist' for class [`']String'/) { |e|
      # a NameError and not a NoMethodError
      e.class.should == NameError
    }
