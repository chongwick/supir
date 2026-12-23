  class C
    CONST = 1
  end

  r = Ractor.new { C.dup }

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
