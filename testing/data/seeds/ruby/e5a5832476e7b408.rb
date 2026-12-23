    enum = Enumerator.produce(0) do | prev|
      raise StopIteration if prev >= 2
      prev + 1
    end

    enum.to_a.should == [0, 1, 2]
