STR = "hello"
module M
  def self.str; STR; end
end

begin
  Ractor.new{ M.str }.join
rescue Ractor::RemoteError => e
  e.cause.message
end
