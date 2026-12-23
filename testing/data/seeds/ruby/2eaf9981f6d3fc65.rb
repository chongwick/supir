  module M
    def m(*a) = a
  end

  r = Ractor.new do
    M.send(:ruby2_keywords, :m)
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
