      obj = Object.new
      set = Set["a", "b", "c"]

      obj.should_not_receive(:==)
      set.include?(obj)
