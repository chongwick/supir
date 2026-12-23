    foo = 10
    -> {
      binding.local_variable_defined?(:foo)
    }.call.should == true
