  HAX = -> { }
  Ractor.new(&HAX).join

  HAX.instance_variable_set(:@foo, Object.new)
  Ractor.shareable?(HAX).to_s
