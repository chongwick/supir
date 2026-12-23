  shared = Ractor.new{}

  begin
    shared.instance_variable_set(:@iv, 'str')
  rescue Ractor::IsolationError => e
    e.message
  end
