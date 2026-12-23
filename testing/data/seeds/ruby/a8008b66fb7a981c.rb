      ENV["foo"] = "oof"
      ENV["bar"] = "rab"
      -> {
        ENV.fetch_values("bar", "y", "foo", "z")
      }.should.raise(KeyError, 'key not found: "y"')
