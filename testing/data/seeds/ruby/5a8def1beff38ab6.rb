      proc {
        _1; binding.local_variable_defined?(:_1)
      }.should.raise(NameError, "numbered parameter '_1' is not a local variable")
