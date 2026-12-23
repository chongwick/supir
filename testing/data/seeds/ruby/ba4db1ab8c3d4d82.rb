        format = +"usec"
        format.should_not_receive(:to_sym)
        -> { Time.at(0, 123456, format) }.should.raise(ArgumentError)
