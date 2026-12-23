  module M; end
  Ractor.new { M.clone rescue $!.class.to_s }.value
