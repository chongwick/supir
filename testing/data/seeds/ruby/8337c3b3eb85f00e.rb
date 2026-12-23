    x = nil

    instance_eval "x = :value"

    x.should == :value
