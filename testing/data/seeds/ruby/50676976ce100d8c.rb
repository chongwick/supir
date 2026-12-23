    p = -> { true }
    p.curry.should.instance_of?(Proc)
