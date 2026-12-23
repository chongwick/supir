      proc {
        _1; binding.local_variable_get(:_1)
      }.should.raise(NameError, "numbered parameter '_1' is not a local variable")
