    object = Object.new
    def object.foo(&)
    end

    object.method(:foo).parameters.should == [[:block, :&]]
