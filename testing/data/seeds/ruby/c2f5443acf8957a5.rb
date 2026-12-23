  begin
    Ractor.new
  rescue ArgumentError => e
    e.message
  end
