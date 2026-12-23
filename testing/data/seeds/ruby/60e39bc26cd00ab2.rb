    number = 10

    -> {
      binding.local_variable_get(:number)
    }.call.should == 10
