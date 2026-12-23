    error = NameError.new("original", :name)

    -> { raise error, "replacement" }.should.raise(NameError, "replacement") { |raised|
      raised.name.should == :name
    }
