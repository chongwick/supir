    h = {}
    h[:foo] = [ { bar: [ 1 ] }, [ obj = Object.new, 'str' ] ]
    def obj.dig(*args); [ 42 ] end

    h.dig(:foo, 0, :bar).should == [ 1 ]
    h.dig(:foo, 0, :bar, 0).should == 1
    h.dig(:foo, 1, 1).should == 'str'
    # MRI does not recurse values returned from `obj.dig`
    h.dig(:foo, 1, 0, 0).should == [ 42 ]
    h.dig(:foo, 1, 0, 0, 10).should == [ 42 ]
