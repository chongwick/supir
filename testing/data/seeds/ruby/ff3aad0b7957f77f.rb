    class DefineMethodSpecClass
      method = define_method("return_test") { true }
      method.should == :return_test
    end
