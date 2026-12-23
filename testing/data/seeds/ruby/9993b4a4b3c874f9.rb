    x = Object.new
    def x.foo; yield 'bar'; end

    m = x.method :foo
    result = nil
    m.to_proc.call {|val| result = val}
    result.should == 'bar'
