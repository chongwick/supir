  begin
    Ractor.select
  rescue ArgumentError => e
    e.message
  end
