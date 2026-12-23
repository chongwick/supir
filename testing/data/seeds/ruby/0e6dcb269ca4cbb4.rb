  module M; end

  r = Ractor.new do
    M.send(:refine, Class.new) { def z = 1 }
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
