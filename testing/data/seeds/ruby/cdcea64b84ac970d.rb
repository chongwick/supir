      proc {
        _1; binding.local_variable_set(:_1, "b")
      }.should.raise(NameError, "numbered parameter '_1' is not a local variable")
