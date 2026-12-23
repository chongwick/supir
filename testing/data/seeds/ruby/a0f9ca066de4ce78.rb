  pr = Proc.new{ :ok }
  pr.instance_variable_set(:@iv, Object.new)
  pr.freeze

  Ractor.new(&pr).value.to_s
