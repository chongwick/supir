    klass = Class.new
    obj = klass.new
    sclass = obj.singleton_class

    -> { sclass.send :undef_method, :not_exist }.should.raise(NameError, /undefined method [`']not_exist' for class [`']#{sclass}'/) { |e|
      e.message.should =~ /[`']#<Class:#<#<Class:/

      # a NameError and not a NoMethodError
      e.class.should == NameError
    }
