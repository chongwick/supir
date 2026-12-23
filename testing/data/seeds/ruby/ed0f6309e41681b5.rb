    instance = Struct.new(:a, :b).new(:one, :two)
    instance.dig(0).should == :one
    instance.dig(1).should == :two
