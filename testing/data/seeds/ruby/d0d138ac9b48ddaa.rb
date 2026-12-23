    m = Module.new

    m::A, m::B = :a, :b

    m::A.should == :a
    m::B.should == :b
