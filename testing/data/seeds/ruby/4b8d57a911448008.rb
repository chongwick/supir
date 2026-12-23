  r = Ractor.new do
    String.freeze
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
