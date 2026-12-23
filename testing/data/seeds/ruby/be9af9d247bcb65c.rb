      obj = Object.new
      obj.should_not_receive(:m)
      nil&.unknown(obj.m) { obj.m }
