    -> {
      catch :blah do
        throw :blah, :return_value, 2
      end
    }.should.raise(ArgumentError)

    -> {
      catch :blah do
        throw :blah, :return_value, 2, 3, 4, 5
      end
    }.should.raise(ArgumentError)
