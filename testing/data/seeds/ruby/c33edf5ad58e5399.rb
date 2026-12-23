      object = Marshal.load(Marshal.dump(Kernel), freeze: true)
      object.should_not.frozen?
      Kernel.should_not.frozen?
