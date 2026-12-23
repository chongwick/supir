      -> {
        ENV.fetch('foo')
      }.should.raise(KeyError, 'key not found: "foo"')
