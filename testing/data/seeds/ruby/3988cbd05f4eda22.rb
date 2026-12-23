        Enumerator.new { |y| y.yield(foo: 42) }.to_a.should == [{ foo: 42 }]
        Enumerator.new { |y| y.yield(foo: 42) }.first.should == { foo: 42 }

        Enumerator.new { |y| y.yield(123, foo: 42) }.to_a.should == [[123, { foo: 42 }]]
        Enumerator.new { |y| y.yield(123, foo: 42) }.first.should == [123, { foo: 42 }]
