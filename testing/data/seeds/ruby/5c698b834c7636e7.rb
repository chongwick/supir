      enum = Enumerator.new do |yielder|
        "a\nb\nc".each_line(&yielder)
      end

      enum.to_a.should == ["a\n", "b\n", "c"]
