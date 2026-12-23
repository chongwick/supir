      h = { a: 1 }
      h.compare_by_identity
      unmarshalled = Marshal.load(Marshal.dump(h))
      unmarshalled.should.compare_by_identity?

      h = { a: 1 }
      unmarshalled = Marshal.load(Marshal.dump(h))
      unmarshalled.should_not.compare_by_identity?
