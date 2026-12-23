    -> {
      Thread.each_caller_location(12, foo: 10) {}
    }.should.raise(ArgumentError);
