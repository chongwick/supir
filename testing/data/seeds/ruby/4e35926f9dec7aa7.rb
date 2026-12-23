      a = 0
      ->{ a.instance_variable_set("@test", 1) }.should.raise(RuntimeError)
