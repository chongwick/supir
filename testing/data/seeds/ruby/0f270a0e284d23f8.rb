  begin
    r = Ractor.new(name: [{}]) {}
  rescue TypeError => e
    'ok'
  end
