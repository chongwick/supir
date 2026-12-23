      object = Marshal.load(Marshal.dump(Object), freeze: true)
      object.should_not.frozen?
      Object.should_not.frozen?
