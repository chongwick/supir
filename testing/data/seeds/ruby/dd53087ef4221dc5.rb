    p = proc {|x| }
    p.parameters.should.instance_of?(Array)
    p.parameters.first.should.instance_of?(Array)
