        Enumerator.new { |y| y.<<(foo: 42) }.to_a.should == [{ foo: 42 }]
        Enumerator.new { |y| y.<<(foo: 42) }.first.should == { foo: 42 }
