    enum = Object.new.to_enum
    -> do
      enum.each { |e| e }
    end.should.raise(NoMethodError)
